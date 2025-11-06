import { useState } from 'react'
import { FileText, Calendar, Clock, MapPin, Users, ListChecks, ChevronDown, ChevronUp, Download, FileCheck, Wrench, DollarSign, UserCheck, Scale, AlertTriangle } from 'lucide-react'
import renanPhoto from './assets/RENANBRAGA.png'
import pedroPhoto from './assets/PEDROMESQUITA.png'
import higoPhoto from './assets/HIGOSILVA.png'
import fellipePhoto from './assets/FELLIPEANTUNES.png'
import sidineiPhoto from './assets/SIDNEISOARES.png'
import anatostesPhoto from './assets/ANATOSTES.jpg'
import camilaPhoto from './assets/CAMILARODRIGUES.png'
import anacarolinePhoto from './assets/ANACAROLINE.png'
import './App.css'

function App() {
  const [expandedSections, setExpandedSections] = useState({})

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white shadow-2xl">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <FileText className="w-12 h-12 text-blue-400" />
              <div>
                <h1 className="text-4xl font-bold tracking-tight">ATA DE REUNIÃO – KICK-OFF INTERNO</h1>
                <p className="text-blue-300 text-sm mt-1">Contrato CW2368914 – CSN TECAR</p>
              </div>
            </div>
            <a 
              href="/1.CSN-KWAY-COM-GER-20251009.pdf" 
              download="Ata_Kickoff_CSN_TECAR_2025-10-09.pdf"
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-lg transition-all duration-200 border border-white/30 hover:border-white/50"
            >
              <Download className="w-5 h-5" />
              <span className="font-semibold">Baixar PDF</span>
            </a>
          </div>
          
          {/* Meeting Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-blue-300" />
              <div>
                <p className="text-xs text-blue-200">Data</p>
                <p className="font-semibold">09/10/2025</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-300" />
              <div>
                <p className="text-xs text-blue-200">Horário</p>
                <p className="font-semibold">10:30 – 12:00</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-300" />
              <div>
                <p className="text-xs text-blue-200">Local</p>
                <p className="font-semibold">KWAY – Sala de Reuniões</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-300" />
              <div>
                <p className="text-xs text-blue-200">Organizador</p>
                <p className="font-semibold">Renan Braga</p>
              </div>
            </div>
          </div>

          {/* Informações Adicionais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-xs text-blue-200 mb-1">Serviço</p>
              <p className="font-semibold">Varrição mecanizada – varredeiras mecânico-aspiradas</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-xs text-blue-200 mb-1">Apresentação Reunião de Kick-Off</p>
              <a 
                href="https://kickoff-ralxh4.manus.space/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-semibold hover:text-blue-300 transition-colors duration-200 underline decoration-blue-400 underline-offset-2"
              >
                kickoff-ralxh4.manus.space
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        
        {/* Participants */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-8 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-slate-800">Participantes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="https://www.linkedin.com/in/renan-ferreira-braga-b64b3b36/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-600 flex items-center gap-4 hover:bg-green-100 transition-colors duration-200">
              <img src={renanPhoto} alt="Renan Braga" className="w-16 h-16 rounded-full object-cover border-4 border-green-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Renan Braga</p>
                <p className="text-xs text-slate-600">COM</p>
                <p className="text-xs text-slate-500 mt-1">renan.braga@kway.com.br</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/pedrohzeus/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-600 flex items-center gap-4 hover:bg-green-100 transition-colors duration-200">
              <img src={pedroPhoto} alt="Pedro Mesquita" className="w-16 h-16 rounded-full object-cover border-4 border-green-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Pedro Mesquita</p>
                <p className="text-xs text-slate-600">COM</p>
                <p className="text-xs text-slate-500 mt-1">pedro.mesquita@kway.com.br</p>
              </div>
            </a>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-600 flex items-center gap-4">
              <img src={higoPhoto} alt="Higo Silva" className="w-16 h-16 rounded-full object-cover border-4 border-blue-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Higo Silva</p>
                <p className="text-xs text-slate-600">FIN</p>
                <p className="text-xs text-slate-500 mt-1">higo.silva@kway.com.br</p>
              </div>
            </div>
            <a href="https://www.linkedin.com/in/fellipe-antunes-9a811165/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border-l-4 border-orange-600 flex items-center gap-4 hover:bg-orange-100 transition-colors duration-200">
              <img src={fellipePhoto} alt="Fellipe Antunes" className="w-16 h-16 rounded-full object-cover border-4 border-orange-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Fellipe Antunes</p>
                <p className="text-xs text-slate-600">OPE</p>
                <p className="text-xs text-slate-500 mt-1">fellipe.antunes@kway.com.br</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/sidinei-soares-da-silva-508730160/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border-l-4 border-orange-600 flex items-center gap-4 hover:bg-orange-100 transition-colors duration-200">
              <img src={sidineiPhoto} alt="Sidinei Soares" className="w-16 h-16 rounded-full object-cover border-4 border-orange-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Sidinei Soares</p>
                <p className="text-xs text-slate-600">OPE</p>
                <p className="text-xs text-slate-500 mt-1">sidinei.soares@kway.com.br</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/ana-tostes-097728334/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border-l-4 border-purple-600 flex items-center gap-4 hover:bg-purple-100 transition-colors duration-200">
              <img src={anatostesPhoto} alt="Ana Tostes" className="w-16 h-16 rounded-full object-cover border-4 border-purple-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Ana Tostes</p>
                <p className="text-xs text-slate-600">JUR</p>
                <p className="text-xs text-slate-500 mt-1">ana.tostes@kway.com.br</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/camilaheitor/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border-l-4 border-purple-600 flex items-center gap-4 hover:bg-purple-100 transition-colors duration-200">
              <img src={camilaPhoto} alt="Camila Heitor" className="w-16 h-16 rounded-full object-cover border-4 border-purple-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Camila Heitor</p>
                <p className="text-xs text-slate-600">JUR</p>
                <p className="text-xs text-slate-500 mt-1">juridico@kway.com.br</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/caroline-ribeiro-8385b91aa/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-pink-50 to-pink-100 p-4 rounded-lg border-l-4 border-pink-600 flex items-center gap-4 hover:bg-pink-100 transition-colors duration-200">
              <img src={anacarolinePhoto} alt="Ana Caroline" className="w-16 h-16 rounded-full object-cover border-4 border-pink-600 shadow-lg" />
              <div>
                <p className="font-bold text-slate-800">Ana Caroline</p>
                <p className="text-xs text-slate-600">RH</p>
                <p className="text-xs text-slate-500 mt-1">ana.caroline@kway.com.br</p>
              </div>
            </a>
          </div>
        </section>

        {/* Seção 1 - Resumo do Contrato */}
        <section className="bg-white rounded-xl shadow-lg mb-8 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
          <button 
            onClick={() => toggleSection('resumo-contrato')}
            className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <FileCheck className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-slate-800">1. Resumo do Contrato</h2>
            </div>
            {expandedSections['resumo-contrato'] ? (
              <ChevronUp className="w-8 h-8 text-slate-600" />
            ) : (
              <ChevronDown className="w-8 h-8 text-slate-600" />
            )}
          </button>

          {expandedSections['resumo-contrato'] && (
            <div className="p-8 pt-0 border-t border-slate-200 space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-slate-700"><strong>Prazo:</strong> 36 meses (28/02/2026 → 28/09/2029)</p>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-slate-700"><strong>Equipamentos:</strong> Três varredeiras (2× Dulevo 6000 + 1× DK120)</p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-slate-700"><strong>Mobilização:</strong> Até 180 dias</p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Entrega faseada:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Duas máquinas no início (6000 24h + DK120 ADM)</li>
                  <li>Terceira máquina em janeiro/2027</li>
                </ul>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                <p className="text-slate-700"><strong>Reajuste:</strong> IPCA acumulado de 12 meses</p>
              </div>
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                <p className="text-slate-700"><strong>Manutenção:</strong> Preventiva e corretiva 100% KWAY</p>
              </div>
              <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded">
                <p className="text-slate-700"><strong>Telemetria:</strong> Obrigatória (tempo trabalhado, rodagem, consumo, partidas, localização e modo de operação)</p>
              </div>
            </div>
          )}
        </section>

        {/* Seção 2 - Operação, Manutenção e SLA */}
        <section className="bg-white rounded-xl shadow-lg mb-8 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
          <button 
            onClick={() => toggleSection('operacao-manutencao')}
            className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <Wrench className="w-8 h-8 text-orange-600" />
              <h2 className="text-3xl font-bold text-slate-800">2. Operação, Manutenção e SLA</h2>
            </div>
            {expandedSections['operacao-manutencao'] ? (
              <ChevronUp className="w-8 h-8 text-slate-600" />
            ) : (
              <ChevronDown className="w-8 h-8 text-slate-600" />
            )}
          </button>

          {expandedSections['operacao-manutencao'] && (
            <div className="p-8 pt-0 border-t border-slate-200 space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Manutenção Preventiva:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Carência de até 3h semanais por equipamento</li>
                  <li>Aviso prévio de 48h</li>
                  <li>Sem glosa (não cumulativa)</li>
                </ul>
              </div>
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Manutenção Corretiva:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>SLA de restabelecimento em até 24h após abertura da ocorrência</li>
                  <li>Conta integralmente para disponibilidade (≥ 95%)</li>
                </ul>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Telemetria - Métricas obrigatórias:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Tempo trabalhado</li>
                  <li>Rodagem</li>
                  <li>Consumo</li>
                  <li>Partidas</li>
                  <li>Localização</li>
                  <li>Modo de operação</li>
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Seção 3 - Financeiro */}
        <section className="bg-white rounded-xl shadow-lg mb-8 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
          <button 
            onClick={() => toggleSection('financeiro')}
            className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-bold text-slate-800">3. Financeiro</h2>
            </div>
            {expandedSections['financeiro'] ? (
              <ChevronUp className="w-8 h-8 text-slate-600" />
            ) : (
              <ChevronDown className="w-8 h-8 text-slate-600" />
            )}
          </button>

          {expandedSections['financeiro'] && (
            <div className="p-8 pt-0 border-t border-slate-200 space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-slate-700"><strong>Medição:</strong> Mensal, até o 5º dia útil</p>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                <p className="text-slate-700"><strong>Pagamento:</strong> P120 (120 dias após medição)</p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-slate-700"><strong>Reajuste:</strong> IPCA acumulado de 12 meses</p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-slate-700"><strong>Nota Fiscal:</strong> Única, sem necessidade de desmembramento</p>
              </div>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-slate-700"><strong>PDZ/SIG:</strong> Verificar necessidade de cadastro</p>
              </div>
            </div>
          )}
        </section>

        {/* Seção 4 - Recursos Humanos */}
        <section className="bg-white rounded-xl shadow-lg mb-8 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
          <button 
            onClick={() => toggleSection('recursos-humanos')}
            className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <UserCheck className="w-8 h-8 text-pink-600" />
              <h2 className="text-3xl font-bold text-slate-800">4. Recursos Humanos</h2>
            </div>
            {expandedSections['recursos-humanos'] ? (
              <ChevronUp className="w-8 h-8 text-slate-600" />
            ) : (
              <ChevronDown className="w-8 h-8 text-slate-600" />
            )}
          </button>

          {expandedSections['recursos-humanos'] && (
            <div className="p-8 pt-0 border-t border-slate-200 space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-slate-700"><strong>Contratação:</strong> 8 colaboradores (6 operadores, 1 mecânico, 1 líder)</p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Jornada:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Opção 1: 3 turnos de 8h (seg-sex)</li>
                  <li>Opção 2: Escala 12×36</li>
                </ul>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Requisitos:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Integração CSN</li>
                  <li>Treinamentos obrigatórios</li>
                  <li>EPIs específicos</li>
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Seção 5 - Jurídico e Penalidades */}
        <section className="bg-white rounded-xl shadow-lg mb-8 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
          <button 
            onClick={() => toggleSection('juridico-penalidades')}
            className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <Scale className="w-8 h-8 text-purple-600" />
              <h2 className="text-3xl font-bold text-slate-800">5. Jurídico e Penalidades</h2>
            </div>
            {expandedSections['juridico-penalidades'] ? (
              <ChevronUp className="w-8 h-8 text-slate-600" />
            ) : (
              <ChevronDown className="w-8 h-8 text-slate-600" />
            )}
          </button>

          {expandedSections['juridico-penalidades'] && (
            <div className="p-8 pt-0 border-t border-slate-200 space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Itens para inserir na minuta:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Carência de 3h para manutenção preventiva</li>
                  <li>SLA de 24h para manutenção corretiva</li>
                  <li>Reajuste por IPCA</li>
                </ul>
              </div>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-slate-700 mb-2"><strong>Penalidades (Cláusula 12):</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-4">
                  <li>Advertência</li>
                  <li>Multa de 0,5% a 10%</li>
                  <li>Suspensão</li>
                  <li>Inidoneidade</li>
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Seção 6 - Observações e Riscos */}
        <section className="bg-white rounded-xl shadow-lg mb-8 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
          <button 
            onClick={() => toggleSection('observacoes-riscos')}
            className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
              <h2 className="text-3xl font-bold text-slate-800">6. Observações e Riscos</h2>
            </div>
            {expandedSections['observacoes-riscos'] ? (
              <ChevronUp className="w-8 h-8 text-slate-600" />
            ) : (
              <ChevronDown className="w-8 h-8 text-slate-600" />
            )}
          </button>

          {expandedSections['observacoes-riscos'] && (
            <div className="p-8 pt-0 border-t border-slate-200 space-y-4">
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-slate-700"><strong>Risco 1:</strong> Atraso na mobilização devido à importação de equipamentos.</p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-slate-700"><strong>Risco 2:</strong> Dificuldade na contratação de mão de obra especializada na região.</p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-slate-700"><strong>Risco 3:</strong> Variação cambial impactar o custo dos equipamentos e peças.</p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-slate-700"><strong>Responsável Jurídico:</strong> Ana Tostes e Camila Heitor devem analisar os riscos e propor cláusulas de mitigação.</p>
              </div>
            </div>
          )}
        </section>

        {/* Entregáveis */}
        <section className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <ListChecks className="w-8 h-8 text-green-600" />
            <h2 className="text-3xl font-bold text-slate-800">Definição de Entregáveis</h2>
          </div>
          <div className="overflow-x-auto bg-slate-900 rounded-lg p-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="border-b-2 border-slate-700 p-4 text-slate-300">Ação</th>
                  <th className="border-b-2 border-slate-700 p-4 text-slate-300">Responsável</th>
                  <th className="border-b-2 border-slate-700 p-4 text-slate-300">Prazo</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Consolidar observações e enviar divergências à CSN (minuta)</td>
                  <td className="border-b border-slate-700 p-4 text-purple-500">Jurídico (Camila) + Comercial (Renan/Pedro)</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">10/10/2025</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Inserir na minuta: mobilização 180d, 3ª máquina jan/2027, reajuste IPCA 12m</td>
                  <td className="border-b border-slate-700 p-4 text-purple-500">Camila Heitor</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">10/10/2025</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Definir jornada 24h (3×8h + folguista ou 12×36) e impacto de custo</td>
                  <td className="border-b border-slate-700 p-4 text-pink-500">RH (Ana Caroline) + Operação (Fellipe)</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">15/10/2025</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Planejar e agendar treinamentos (Oito Ambiental/Dulevo) – operadores/mecânico</td>
                  <td className="border-b border-slate-700 p-4 text-orange-500">Operação + RH</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">Antes do start-up</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Selecionar/instalar telemetria e parametrizar métricas/SLA</td>
                  <td className="border-b border-slate-700 p-4 text-blue-500">Time Técnico / Operação</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">Antes do start-up</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Definir apólices de seguro (equipamento interno e eventual veículo)</td>
                  <td className="border-b border-slate-700 p-4 text-blue-500">Financeiro + Jurídico</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">Antes do start-up</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Confirmar ICMS efetivo/benefício (0-4%) para CAPEX na TK</td>
                  <td className="border-b border-slate-700 p-4 text-blue-500">Fiscal/Tributário + Suprimentos</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">Em aberto</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Estabelecer PDZ de medição/FR/SIG; designar responsável por cobrança</td>
                  <td className="border-b border-slate-700 p-4 text-blue-500">Financeiro (Higo Silva) + CSN (Vitor)</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">09/10/2025</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Elaborar memória de cálculo para composição (70/30, 80/20, 90/10)</td>
                  <td className="border-b border-slate-700 p-4 text-orange-500">Controladoria + Comercial</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">Em aberto</td>
                </tr>
                <tr className="bg-slate-900 hover:bg-slate-800">
                  <td className="border-b border-slate-700 p-4 text-slate-300">Formalizar cronograma faseado (2026-01/03 e 2027-01)</td>
                  <td className="border-b border-slate-700 p-4 text-purple-500">Operação + Jurídico</td>
                  <td className="border-b border-slate-700 p-4 text-slate-300">Em aberto</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 mt-12 text-center">
        <div className="container mx-auto px-6">
          <p className="text-sm mb-1">Encerramento: 12h00</p>
          <p className="text-sm mb-4">Elaboração: Renan Braga | Revisão: Camila Heitor (Jurídico)</p>
          <p className="text-xs mb-1">&copy; 2025 KWAY Soluções Integradas</p>
          <p className="text-xs mb-1">Departamento Comercial / Key Account Mineração & Heavy Industry</p>
          <p className="text-xs"><a href="https://www.kway.com.br" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">www.kway.com.br</a></p>
        </div>
      </footer>
    </div>
  )
}

export default App
