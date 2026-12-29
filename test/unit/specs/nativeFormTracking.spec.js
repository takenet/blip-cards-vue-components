// `trackingHandlers`: the form reports the fields it uses and the ones the user confirms.
import { renderVNode, findAll } from '../helpers/vueSfc'
import NativeForm from '../../../src/components/NativeForm.vue'
import BlipCard from '../../../src/components/BlipCard.vue'
import BlipGroupCard from '../../../src/components/BlipGroupCard.vue'

const USED = 'onFormFieldUsed'
const FILLED = 'onFormFieldFilled'

const validation = {
  steps: [
    {
      fields: [
        { id: 'nome', label: 'Nome', type: 'text', required: true },
        { id: 'apelido', label: 'Apelido', type: 'text' }
      ]
    },
    {
      fields: [
        { id: 'plano', label: 'Plano', type: 'radio', options: [{ value: 'a', label: 'A' }] },
        { id: 'obs', label: 'Obs', type: 'textarea', showWhen: { field: 'plano', equals: 'a' } }
      ]
    }
  ]
}

const createForm = (props) => {
  const events = []
  const record = (name) => (payload) => events.push([name, payload.fieldId, payload.fieldType])
  const { vm } = renderVNode(NativeForm, {
    document: { validation },
    trackingHandlers: { [USED]: record(USED), [FILLED]: record(FILLED) },
    ...props
  })
  // Not mounted: submit only checks that the form exists
  vm.$refs.form = {}
  return { vm, events }
}

const submit = (vm) => {
  // Skips the step-change guard against double clicks
  vm.lastStepChangeAt = 0
  vm.submit()
}

const only = (events, name) => events.filter((event) => event[0] === name).map((event) => event.slice(1))

describe('NativeForm - tracking', () => {
  let previousDocument

  before(() => {
    // focusField runs after a blocked submit
    previousDocument = global.document
    global.document = { getElementById: () => null }
  })

  after(() => {
    global.document = previousDocument
  })

  it('reports every field of the form as used when it is shown', () => {
    const { events } = createForm()
    expect(events).to.deep.equal([
      [USED, 'nome', 'text'],
      [USED, 'apelido', 'text'],
      [USED, 'plano', 'radio'],
      [USED, 'obs', 'textarea']
    ])
  })

  it('reports each filled field once, when its step is confirmed', () => {
    const { vm, events } = createForm()

    submit(vm)
    expect(only(events, FILLED)).to.deep.equal([])

    vm.formValues.nome = 'Maria'
    expect(only(events, FILLED)).to.deep.equal([])
    submit(vm)
    expect(only(events, FILLED)).to.deep.equal([['nome', 'text']])

    vm.back()
    submit(vm)
    vm.formValues.plano = 'a'
    submit(vm)
    expect(vm.submitted).to.equal(true)
    expect(only(events, FILLED)).to.deep.equal([['nome', 'text'], ['plano', 'radio']])
  })

  it('describes the field without the answer, the pre-filled value, the label or the options', () => {
    const payloads = []
    const { vm } = renderVNode(NativeForm, {
      document: {
        validation: {
          steps: [
            { fields: [{ id: 'nome', label: 'Nome de Maria', type: 'text', value: 'Maria', required: true }] },
            { fields: [{ id: 'conta', label: 'Conta', type: 'select', value: '123', options: [{ value: '123', label: 'Conta 123' }] }] }
          ]
        }
      },
      fullDocument: { id: 'msg-1' },
      trackingHandlers: { [FILLED]: (...args) => payloads.push(args) }
    })
    vm.$refs.form = {}
    submit(vm)
    submit(vm)

    expect(payloads).to.deep.equal([
      [{ messageId: 'msg-1', fieldId: 'nome', fieldType: 'text', required: true, step: 1, stepCount: 2 }],
      [{ messageId: 'msg-1', fieldId: 'conta', fieldType: 'select', required: false, step: 2, stepCount: 2 }]
    ])
  })

  it('reports nothing for a form that cannot be answered', () => {
    const { events } = createForm({ hideOptions: true })
    expect(events).to.deep.equal([])
  })

  it('sends the form even when a handler throws', () => {
    const sent = []
    const fail = () => { throw new Error('analytics unavailable') }
    const originalError = console.error
    console.error = () => {}
    try {
      const { vm } = createForm({
        trackingHandlers: { [USED]: fail, [FILLED]: fail },
        onSelected: (summary) => sent.push(summary)
      })
      vm.formValues.nome = 'Maria'
      submit(vm)
      submit(vm)
    } finally {
      console.error = originalError
    }
    expect(sent).to.have.length(1)
  })

  it('receives the handlers through blip-card and blip-group-card', () => {
    const trackingHandlers = {}
    const form = { type: 'application/vnd.blip.form+json', content: { validation } }
    const handlersGivenTo = (component, propsData, tag) => {
      const { vnode } = renderVNode(component, { ...propsData, trackingHandlers })
      return findAll(vnode, (node) => node.tag === tag)[0].data.attrs['tracking-handlers']
    }

    expect(handlersGivenTo(BlipCard, { document: form }, 'native-form')).to.equal(trackingHandlers)
    expect(handlersGivenTo(BlipGroupCard, { documents: [{ id: '1', position: 'left', document: form }] }, 'blip-card'))
      .to.equal(trackingHandlers)
  })
})
