import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Store, MessageCircle } from 'lucide-react'
import { planosEspeciais, planosOficiais } from './data/planos.js'
import './App.css'

function App() {
  const [selecoes, setSelecoes] = useState({})
  
  const lojas = Object.keys(planosEspeciais)
  const lojasDisponiveis = lojas.length
  const lojasSelecionadas = Object.keys(selecoes).length
  
  const valorTotal = Object.entries(selecoes).reduce((total, [loja, planoIndex]) => {
    const plano = planosEspeciais[loja].planos[planoIndex]
    return total + plano.valor
  }, 0)

  const calcularEconomia = () => {
    let totalOficial = 0
    let totalEspecial = 0
    
    Object.entries(selecoes).forEach(([loja, planoIndex]) => {
      const planoEspecial = planosEspeciais[loja].planos[planoIndex]
      const planoOficial = planosOficiais[loja].planos[planoIndex]
      
      totalEspecial += planoEspecial.valor
      totalOficial += planoOficial.valor
    })
    
    return totalOficial - totalEspecial
  }

  const selecionarPlano = (loja, planoIndex) => {
    setSelecoes(prev => ({
      ...prev,
      [loja]: planoIndex
    }))
  }

  const gerarMensagemWhatsApp = () => {
    let mensagem = "🏪 *PROPOSTA COMERI*\n\n"
    
    Object.entries(selecoes).forEach(([loja, planoIndex]) => {
      const dadosLoja = planosEspeciais[loja]
      const plano = dadosLoja.planos[planoIndex]
      
      mensagem += `📍 *${loja}*\n`
      mensagem += `• Anúncios: ${dadosLoja.anuncios}\n`
      mensagem += `• Destaques: ${plano.destaques}\n`
      mensagem += `• Valor: R$ ${plano.valor.toFixed(2).replace('.', ',')}\n\n`
    })
    
    mensagem += `💰 *TOTAL: R$ ${valorTotal.toFixed(2).replace('.', ',')}\n\n`
    
    if (lojasSelecionadas === lojasDisponiveis) {
      const economia = calcularEconomia()
      mensagem += `🎉 *Economia: R$ ${economia.toFixed(2).replace('.', ',')}* em relação aos valores de tabela oficial!`
    }
    
    return encodeURIComponent(mensagem)
  }

  const enviarWhatsApp = () => {
    const numeroWhatsApp = "5541992466307"
    const mensagem = gerarMensagemWhatsApp()
    const url = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`
    window.open(url, '_blank')
  }

  const todasLojasSelecionadas = lojasSelecionadas === lojasDisponiveis

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Proposta Comeri</h1>
            <p className="text-lg text-gray-600">Selecione o plano de destaques para cada loja</p>
          </div>
        </div>
      </div>

      {/* Resumo */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Card className="mb-8 bg-white shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              Resumo da Proposta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{lojasDisponiveis}</div>
                <div className="text-sm text-gray-600">Lojas Disponíveis</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{lojasSelecionadas}</div>
                <div className="text-sm text-gray-600">Lojas Selecionadas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  R$ {valorTotal.toFixed(2).replace('.', ',')}
                </div>
                <div className="text-sm text-gray-600">Valor Total</div>
              </div>
            </div>
            
            {todasLojasSelecionadas && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-center text-green-800 font-semibold">
                  🎉 Você está economizando R$ {calcularEconomia().toFixed(2).replace('.', ',')} em relação aos valores de tabela oficial!
                </p>
                <div className="mt-4 text-center">
                  <Button 
                    onClick={enviarWhatsApp}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Enviar via WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Grid de Lojas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lojas.map((loja) => {
            const dadosLoja = planosEspeciais[loja]
            const planoSelecionado = selecoes[loja]
            
            return (
              <Card key={loja} className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Store className="h-5 w-5 text-blue-600" />
                    {loja}
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    Estoque: {dadosLoja.estoque} | Anúncios: {dadosLoja.anuncios}
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {dadosLoja.planos.map((plano, index) => {
                    const isSelected = planoSelecionado === index
                    const colors = [
                      'border-green-500 bg-green-50 text-green-700',
                      'border-blue-500 bg-blue-50 text-blue-700', 
                      'border-orange-500 bg-orange-50 text-orange-700'
                    ]
                    const selectedColors = [
                      'border-green-600 bg-green-600 text-white',
                      'border-blue-600 bg-blue-600 text-white',
                      'border-orange-600 bg-orange-600 text-white'
                    ]
                    
                    return (
                      <Button
                        key={index}
                        variant="outline"
                        className={`w-full justify-between p-4 h-auto ${
                          isSelected ? selectedColors[index] : colors[index]
                        } border-2 hover:scale-105 transition-all`}
                        onClick={() => selecionarPlano(loja, index)}
                      >
                        <div className="text-left">
                          <div className="font-semibold">{plano.destaques} Destaques</div>
                          <div className="text-xs opacity-75">
                            {dadosLoja.anuncios} anúncios
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">
                            R$ {plano.valor.toFixed(2).replace('.', ',')}
                          </div>
                          {isSelected && (
                            <Badge variant="secondary" className="mt-1 bg-white/20">
                              Selecionado
                            </Badge>
                          )}
                        </div>
                      </Button>
                    )
                  })}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App

