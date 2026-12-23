import {
  THREAD_DIVIDER_VARIATION,
  getThreadDividerVariation,
  isThreadDividerMessage
} from '../../../src/utils/threadDivider.js'

const TAKEN_TYPE = 'application/vnd.iris.multi-partner-conversation-control-taken+json'
const PASSED_TYPE = 'application/vnd.iris.multi-partner-conversation-control-passed+json'
const TAKE_TYPE = 'application/vnd.iris.multi-partner-conversation-control-take+json'
const PASS_TYPE = 'application/vnd.iris.multi-partner-conversation-control-pass+json'
const RELEASE_TYPE = 'application/vnd.iris.multi-partner-conversation-control-release+json'

const build = (containerType, value, overrides = {}) => ({
  type: 'application/vnd.iris.multi-partner-conversation+json',
  content: {
    direction: 'outbound',
    sender: 'bot',
    recipient: '5531999998888',
    source: 'messaging_handovers',
    documentContainer: { type: containerType, value }
  },
  ...overrides
})

const buildThreadControl = (type, value) => ({
  ...build(type, value),
  content: {
    direction: 'outbound',
    source: 'thread_control',
    content: { type, value }
  }
})

describe('threadDivider utils', () => {
  describe('getThreadDividerVariation', () => {
    it('returns controlTaken for an external provider', () => {
      const doc = build(TAKEN_TYPE, { new_owner_role: 'external_provider' })
      expect(getThreadDividerVariation(doc)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_TAKEN)
    })

    it('returns controlTaken when the new owner role is missing', () => {
      expect(getThreadDividerVariation(build(TAKEN_TYPE, {}))).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_TAKEN)
      expect(getThreadDividerVariation(build(TAKEN_TYPE, undefined))).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_TAKEN)
    })

    it('returns controlTakenMetaAgent when the new owner is the AI agent', () => {
      const doc = build(TAKEN_TYPE, { new_owner_role: 'ai_agent' })
      expect(getThreadDividerVariation(doc)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_TAKEN_META_AGENT)
    })

    it('returns controlPassed for an external provider', () => {
      const doc = build(PASSED_TYPE, { previous_owner_role: 'external_provider', previous_owner_app_role: 'other' })
      expect(getThreadDividerVariation(doc)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_PASSED)
    })

    it('returns controlPassedMetaAgent by the previous app role or owner role', () => {
      const byAppRole = build(PASSED_TYPE, { previous_owner_app_role: 'meta_business_agent' })
      const byOwnerRole = build(PASSED_TYPE, { previous_owner_role: 'ai_agent' })
      expect(getThreadDividerVariation(byAppRole)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_PASSED_META_AGENT)
      expect(getThreadDividerVariation(byOwnerRole)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_PASSED_META_AGENT)
    })

    it('reads the container under content.content as well', () => {
      const doc = build(TAKEN_TYPE, { new_owner_role: 'ai_agent' })
      doc.content = { source: 'messaging_handovers', content: doc.content.documentContainer }
      expect(getThreadDividerVariation(doc)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_TAKEN_META_AGENT)
    })

    it('keeps the divider variation when the control passed carries conversation_context', () => {
      const doc = build(PASSED_TYPE, {
        previous_owner_app_role: 'meta_business_agent',
        conversation_context: { type: 'summary', summary: { text: 'Summary' } }
      })
      expect(getThreadDividerVariation(doc)).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_PASSED_META_AGENT)
    })

    it('does not require the control metadata', () => {
      expect(getThreadDividerVariation(build(TAKEN_TYPE, {}, { metadata: {} }))).to.equal(THREAD_DIVIDER_VARIATION.CONTROL_TAKEN)
    })

    it('requires the matching source for a handover notification', () => {
      const doc = build(TAKEN_TYPE, {})
      doc.content.source = 'messages'
      expect(getThreadDividerVariation(doc)).to.equal(undefined)
    })

    describe('thread control actions', () => {
      it('renders control acquisition from the gateway envelope', () => {
        const doc = buildThreadControl(TAKE_TYPE, { metadata: 'Escalation assumiu a conversa' })
        expect(getThreadDividerVariation(doc)).to.equal('controlTake')
        expect(isThreadDividerMessage(doc)).to.equal(true)
      })

      it('renders a generic transfer when the pass target is not known to be the AI agent', () => {
        const doc = buildThreadControl(PASS_TYPE, { targetRole: 'marketing', metadata: 'ai_agent' })
        expect(getThreadDividerVariation(doc)).to.equal('controlPass')
        expect(getThreadDividerVariation(buildThreadControl(PASS_TYPE))).to.equal('controlPass')
      })

      it('renders a transfer to Meta Business Agent when the pass target is the AI agent', () => {
        expect(getThreadDividerVariation(buildThreadControl(PASS_TYPE, { targetRole: 'ai_agent' })))
          .to.equal('controlPassMetaAgent')
        expect(getThreadDividerVariation(buildThreadControl(PASS_TYPE, { target_role: 'ai_agent' })))
          .to.equal('controlPassMetaAgent')
      })

      it('renders release separately from a transfer with a documentContainer', () => {
        const doc = buildThreadControl(RELEASE_TYPE, { metadata: 'Conversa liberada' })
        doc.content.documentContainer = doc.content.content
        delete doc.content.content
        expect(getThreadDividerVariation(doc)).to.equal('controlRelease')
        expect(isThreadDividerMessage(doc)).to.equal(true)
      })

      it('rejects mismatched sources, unknown actions, and inexact MIME types', () => {
        expect(isThreadDividerMessage(build(PASS_TYPE, {}))).to.equal(false)
        expect(isThreadDividerMessage(buildThreadControl(PASSED_TYPE, {}))).to.equal(false)
        expect(isThreadDividerMessage(buildThreadControl('application/vnd.iris.multi-partner-conversation-control-reset+json', {}))).to.equal(false)
        expect(isThreadDividerMessage(buildThreadControl(`${PASS_TYPE}; charset=utf-8`, {}))).to.equal(false)
      })
    })

    it('rejects other container and envelope types', () => {
      expect(getThreadDividerVariation(build('text/plain', {}))).to.equal(undefined)
      expect(getThreadDividerVariation(build(TAKEN_TYPE, {}, { type: 'text/plain' }))).to.equal(undefined)
    })

    it('handles empty values', () => {
      expect(getThreadDividerVariation(undefined)).to.equal(undefined)
      expect(getThreadDividerVariation({})).to.equal(undefined)
    })
  })

  describe('isThreadDividerMessage', () => {
    it('is true only when a variation exists', () => {
      expect(isThreadDividerMessage(build(TAKEN_TYPE, {}))).to.equal(true)
      expect(isThreadDividerMessage(build('text/plain', {}))).to.equal(false)
    })
  })
})
