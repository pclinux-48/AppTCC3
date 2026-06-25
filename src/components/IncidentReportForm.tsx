import { useEffect, useState, type ComponentPropsWithoutRef } from 'react'

export interface IncidentReportFormData {
  id: string
  residentName: string
  deviceType: 'Sensor de porta' | 'Câmera' | 'Alarme' | 'Gateway'
  location: string
  priority: 'Baixa' | 'Média' | 'Alta'
  notes: string
}

interface IncidentReportFormProps {
  onSubmitReport: (data: IncidentReportFormData) => void
}

interface IncidentDraft {
  residentName: string
  deviceType: IncidentReportFormData['deviceType']
  location: string
  priority: IncidentReportFormData['priority']
  notes: string
}

type FormSubmitEvent = Parameters<NonNullable<ComponentPropsWithoutRef<'form'>['onSubmit']>>[0]

const initialDraft: IncidentDraft = {
  residentName: '',
  deviceType: 'Sensor de porta',
  location: '',
  priority: 'Média',
  notes: '',
}

export function IncidentReportForm({ onSubmitReport }: IncidentReportFormProps) {
  const [formData, setFormData] = useState<IncidentDraft>(initialDraft)
  const [loadMessage, setLoadMessage] = useState('Carregando sugestões iniciais do sistema...')

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setFormData({
        residentName: 'Paulo César',
        deviceType: 'Sensor de porta',
        location: 'Entrada principal',
        priority: 'Média',
        notes: 'Verificar disparos intermitentes no período noturno.',
      })
      setLoadMessage('Sugestões iniciais carregadas para simular o preenchimento automático.')
    }, 700)

    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const residentLabel = formData.residentName.trim() || 'Novo relatório'
    document.title = `${residentLabel} | Formulário do TCC`

    return () => {
      document.title = 'TCC IoT Residencial'
    }
  }, [formData.residentName])

  function updateField<K extends keyof IncidentDraft>(field: K, value: IncidentDraft[K]) {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }))
  }

  function handleSubmit(event: FormSubmitEvent) {
    event?.preventDefault()

    if (!formData.residentName.trim() || !formData.location.trim() || !formData.notes.trim()) {
      setLoadMessage('Preencha nome, localização e observações antes de enviar.')
      return
    }

    onSubmitReport({
      id: crypto.randomUUID(),
      residentName: formData.residentName.trim(),
      deviceType: formData.deviceType,
      location: formData.location.trim(),
      priority: formData.priority,
      notes: formData.notes.trim(),
    })

    setLoadMessage('Relatório enviado ao componente pai com sucesso.')
    setFormData(initialDraft)
  }

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body p-4 p-lg-5">
        <div className="d-flex flex-column flex-lg-row justify-content-between gap-3 mb-4">
          <div>
            <h3 className="h4 mb-2">Formulário de ocorrência</h3>
            <p className="text-secondary mb-0">
              Registre uma ocorrência do sistema de monitoramento e envie os dados para o `App`.
            </p>
          </div>
          <div className="alert alert-info small mb-0 form-helper-alert">{loadMessage}</div>
        </div>

        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label htmlFor="resident-name" className="form-label">
              Nome do responsável
            </label>
            <input
              id="resident-name"
              className="form-control"
              type="text"
              value={formData.residentName}
              onChange={(event) => updateField('residentName', event.target.value)}
              placeholder="Ex: Paulo César Pereira"
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="device-type" className="form-label">
              Dispositivo
            </label>
            <select
              id="device-type"
              className="form-select"
              value={formData.deviceType}
              onChange={(event) => updateField('deviceType', event.target.value as IncidentReportFormData['deviceType'])}
            >
              <option value="Sensor de porta">Sensor de porta</option>
              <option value="Câmera">Câmera</option>
              <option value="Alarme">Alarme</option>
              <option value="Gateway">Gateway</option>
            </select>
          </div>

          <div className="col-md-6">
            <label htmlFor="incident-location" className="form-label">
              Localização
            </label>
            <input
              id="incident-location"
              className="form-control"
              type="text"
              value={formData.location}
              onChange={(event) => updateField('location', event.target.value)}
              placeholder="Ex: Entrada principal"
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="incident-priority" className="form-label">
              Prioridade
            </label>
            <select
              id="incident-priority"
              className="form-select"
              value={formData.priority}
              onChange={(event) => updateField('priority', event.target.value as IncidentReportFormData['priority'])}
            >
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </div>

          <div className="col-12">
            <label htmlFor="incident-notes" className="form-label">
              Observações
            </label>
            <textarea
              id="incident-notes"
              className="form-control"
              rows={4}
              value={formData.notes}
              onChange={(event) => updateField('notes', event.target.value)}
              placeholder="Descreva o comportamento do equipamento ou a ocorrência observada."
            />
          </div>

          <div className="col-12 d-flex flex-column flex-sm-row gap-2">
            <button className="btn btn-primary" type="submit">
              Enviar relatório
            </button>
            <button className="btn btn-outline-secondary" type="button" onClick={() => setFormData(initialDraft)}>
              Limpar campos
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
