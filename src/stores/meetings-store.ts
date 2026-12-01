import { Store } from '@geajs/core'
import { toggleInArray } from '../lib/filter-set'
import {
  fetchAllMeetingIndexes,
  fetchMeetingDetail,
  meetingGroups,
  type MeetingDetail,
  type MeetingGroupId,
  type MeetingSummary,
} from '../lib/meetings'
import membersAuthStore from './members-auth-store'

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error'

const ALL_GROUPS = Object.keys(meetingGroups) as MeetingGroupId[]

export const meetingGroupFilters = ALL_GROUPS.map((id) => ({
  id,
  label: meetingGroups[id].label,
}))

/** Combined Trial Team + Trial Management Group updates for the members page. */
export class MeetingsStore extends Store {
  meetings: MeetingSummary[] = []
  /** Groups included in the sidebar list; both on by default. */
  selectedGroups: MeetingGroupId[] = [...ALL_GROUPS]
  selectedKey = ''
  selectedMeeting: MeetingDetail | null = null

  indexStatus: LoadStatus = 'idle'
  detailStatus: LoadStatus = 'idle'
  detailError = ''

  get filteredMeetings(): MeetingSummary[] {
    if (this.selectedGroups.length === 0) return []
    return this.meetings.filter((meeting) => this.selectedGroups.includes(meeting.groupId))
  }

  get meetingsMessage(): string {
    if (this.indexStatus === 'idle' || this.indexStatus === 'loading') return 'Loading updates…'
    if (this.indexStatus === 'error') {
      return this.detailError || 'Unable to load updates from GitHub.'
    }
    if (this.indexStatus === 'ready' && this.meetings.length === 0) return 'No updates found.'
    if (this.indexStatus === 'ready' && this.filteredMeetings.length === 0) {
      return 'No updates match the current filters.'
    }
    return ''
  }

  get meetingsMessageClass(): string {
    if (this.indexStatus === 'error') {
      return 'tmg-meeting-list__status tmg-meeting-list__status--error'
    }
    return 'tmg-meeting-list__status'
  }

  initialize() {
    membersAuthStore.hydrateAuth()

    if (membersAuthStore.authenticated && this.indexStatus === 'idle') {
      void this.loadMeetings()
    }
  }

  reset() {
    this.meetings = []
    this.selectedGroups.splice(0, this.selectedGroups.length, ...ALL_GROUPS)
    this.selectedKey = ''
    this.selectedMeeting = null
    this.indexStatus = 'idle'
    this.detailStatus = 'idle'
    this.detailError = ''
  }

  toggleGroup(groupId: MeetingGroupId) {
    toggleInArray(this.selectedGroups, groupId)
    const previousKey = this.selectedKey
    this.syncSelectionToFilter()

    if (!this.selectedKey) {
      this.detailStatus = 'idle'
      return
    }

    if (this.selectedKey !== previousKey || !this.selectedMeeting) {
      void this.loadSelectedMeeting()
    }
  }

  private syncSelectionToFilter() {
    const visible = this.filteredMeetings
    if (visible.some((meeting) => meeting.key === this.selectedKey)) return

    this.selectedKey = visible[0]?.key ?? ''
    this.selectedMeeting = null
  }

  async loadMeetings() {
    if (this.indexStatus === 'loading') return
    if (!membersAuthStore.hasValidSession()) {
      membersAuthStore.logout()
      this.reset()
      return
    }

    this.indexStatus = 'loading'
    this.detailError = ''

    try {
      this.meetings = await fetchAllMeetingIndexes()
      this.indexStatus = 'ready'
      this.syncSelectionToFilter()
      if (this.selectedKey) await this.loadSelectedMeeting()
      else this.detailStatus = 'idle'
    } catch (error) {
      this.indexStatus = 'error'
      this.detailError =
        error instanceof Error ? error.message : 'Unable to load updates from GitHub.'
    }
  }

  async selectMeeting(key: string) {
    if (key === this.selectedKey && this.selectedMeeting) return
    this.selectedKey = key
    await this.loadSelectedMeeting()
  }

  async loadSelectedMeeting() {
    const meeting = this.meetings.find((item) => item.key === this.selectedKey)
    if (!meeting) return
    if (!membersAuthStore.hasValidSession()) {
      membersAuthStore.logout()
      this.reset()
      return
    }

    this.detailStatus = 'loading'
    this.detailError = ''

    try {
      this.selectedMeeting = await fetchMeetingDetail(meeting.groupId, meeting)
      this.detailStatus = 'ready'
    } catch (error) {
      this.detailStatus = 'error'
      this.detailError =
        error instanceof Error ? error.message : 'Unable to load the selected update.'
    }
  }
}

const meetingsStore = new MeetingsStore()
export default meetingsStore
