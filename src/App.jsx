import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import PedirCorridaPage from './pages/PedirCorridaPage'
import AcompanharCorridaPage from './pages/AcompanharCorridaPage'
import PacotesPage from './pages/PacotesPage'
import SaldoCorridaPage from './pages/SaldoCorridaPage'
import CarteiraPage from './pages/CarteiraPage'
import ExtratoPage from './pages/ExtratoPage'
import PlanosPage from './pages/PlanosPage'
import PagamentoRetornoPage from './pages/PagamentoRetornoPage'
import PagamentoPixPage from './pages/PagamentoPixPage'
import ExtratoCorridasPage from './pages/ExtratoCorridasPage'
import CorridasMotoristaPage from './pages/CorridasMotoristaPage'
import AdminCorridasPage from './pages/AdminCorridasPage'
import AdminExecutivoPage from './pages/AdminExecutivoPage'
import AdminAvisosPage from './pages/AdminAvisosPage'
import AdminSaquesPage from './pages/AdminSaquesPage'
import AdminSuportePage from './pages/AdminSuportePage'
import AdminBonusMotoristaPage from './pages/AdminBonusMotoristaPage'
import AdminNotificacoesPage from './pages/AdminNotificacoesPage'
import AdminMotoristasPage from './pages/AdminMotoristasPage'
import MotoristaExecutivoPage from './pages/MotoristaExecutivoPage'
import DoarCorridaPage from './pages/DoarCorridaPage'
import PoliticaPrivacidadePage from './pages/PoliticaPrivacidadePage'
import BaixarPage from './pages/BaixarPage'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            {/* Pública: destino dos anúncios (Globo Ads etc.), leva às lojas com a marcação da campanha. */}
            <Route path="/baixar" element={<BaixarPage />} />
            {/* Pública de propósito — é a URL cadastrada como "Política de privacidade" nos apps
                Cliente e Motorista no Google Play Console, além de ser mostrada nativa dentro dos
                apps (ver PoliticaPrivacidadeScreen.tsx nos dois repositórios mobile). */}
            <Route path="/privacidade" element={<PoliticaPrivacidadePage />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pedir-corrida"
              element={
                <ProtectedRoute role="Cliente">
                  <PedirCorridaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/corrida/:id"
              element={
                <ProtectedRoute role="Cliente">
                  <AcompanharCorridaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pacotes"
              element={
                <ProtectedRoute role="Cliente">
                  <PacotesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/saldo-corridas"
              element={
                <ProtectedRoute role="Cliente">
                  <SaldoCorridaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/carteira"
              element={
                <ProtectedRoute role="Cliente">
                  <CarteiraPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/extrato"
              element={
                <ProtectedRoute role="Cliente">
                  <ExtratoPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/planos"
              element={
                <ProtectedRoute role="Cliente">
                  <PlanosPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pagamentos/retorno"
              element={
                <ProtectedRoute role="Cliente">
                  <PagamentoRetornoPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pagamento-pix"
              element={
                <ProtectedRoute role="Cliente">
                  <PagamentoPixPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/motorista/extrato"
              element={
                <ProtectedRoute role="Motorista">
                  <ExtratoCorridasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/motorista/corridas"
              element={
                <ProtectedRoute role="Motorista">
                  <CorridasMotoristaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/corridas"
              element={
                <ProtectedRoute role="Admin">
                  <AdminCorridasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/executivo"
              element={
                <ProtectedRoute role="Admin">
                  <AdminExecutivoPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/avisos"
              element={
                <ProtectedRoute role="Admin">
                  <AdminAvisosPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/saques"
              element={
                <ProtectedRoute role="Admin">
                  <AdminSaquesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/suporte"
              element={
                <ProtectedRoute role="Admin">
                  <AdminSuportePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/bonus-motorista"
              element={
                <ProtectedRoute role="Admin">
                  <AdminBonusMotoristaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/notificacoes"
              element={
                <ProtectedRoute role="Admin">
                  <AdminNotificacoesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/motoristas"
              element={
                <ProtectedRoute role="Admin">
                  <AdminMotoristasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/motorista/executivo"
              element={
                <ProtectedRoute role="Motorista">
                  <MotoristaExecutivoPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doar-corrida"
              element={
                <ProtectedRoute role="Cliente">
                  <DoarCorridaPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
