import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import FrotaList from "@/pages/frota/list";
import FrotaNew from "@/pages/frota/new";
import FrotaEdit from "@/pages/frota/edit";
import FrotaDetail from "@/pages/frota/detail";
import Operadores from "./pages/Operadores";
import Manutencao from "./pages/Manutencao";
import NewMaintenance from "./pages/manutencao/NewMaintenance";
import OrdensServico from "./pages/OrdensServico";
import Abastecimento from "./pages/Abastecimento";
import NewFueling from "./pages/abastecimento/NewFueling";
import Alugueis from "./pages/Alugueis";
import NewRental from "./pages/alugueis/NewRental";
import Estoque from "./pages/Estoque";
import Projetos from "./pages/Projetos";
import Relatorios from "./pages/Relatorios";
import Configuracoes from "./pages/Configuracoes";
import PlanosCobranca from "./pages/PlanosCobranca";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Index />
              </Layout>
            }
          />
          <Route
            path="/frota"
            element={
              <Layout>
                <FrotaList />
              </Layout>
            }
          />
          <Route
            path="/frota/nova"
            element={
              <Layout>
                <FrotaNew />
              </Layout>
            }
          />
          <Route
            path="/frota/:id"
            element={
              <Layout>
                <FrotaDetail />
              </Layout>
            }
          />
          <Route
            path="/frota/:id/editar"
            element={
              <Layout>
                <FrotaEdit />
              </Layout>
            }
          />
          <Route
            path="/operadores"
            element={
              <Layout>
                <Operadores />
              </Layout>
            }
          />
          <Route
            path="/manutencao"
            element={
              <Layout>
                <Manutencao />
              </Layout>
            }
          />
          <Route
            path="/manutencao/nova"
            element={
              <Layout>
                <NewMaintenance />
              </Layout>
            }
          />
          <Route
            path="/ordens-servico"
            element={
              <Layout>
                <OrdensServico />
              </Layout>
            }
          />
          <Route
            path="/abastecimento"
            element={
              <Layout>
                <Abastecimento />
              </Layout>
            }
          />
          <Route
            path="/abastecimento/novo"
            element={
              <Layout>
                <NewFueling />
              </Layout>
            }
          />
          <Route
            path="/alugueis"
            element={
              <Layout>
                <Alugueis />
              </Layout>
            }
          />
          <Route
            path="/alugueis/novo"
            element={
              <Layout>
                <NewRental />
              </Layout>
            }
          />
          <Route
            path="/estoque"
            element={
              <Layout>
                <Estoque />
              </Layout>
            }
          />
          <Route
            path="/projetos"
            element={
              <Layout>
                <Projetos />
              </Layout>
            }
          />
          <Route
            path="/relatorios"
            element={
              <Layout>
                <Relatorios />
              </Layout>
            }
          />
          <Route
            path="/configuracoes"
            element={
              <Layout>
                <Configuracoes />
              </Layout>
            }
          />
          <Route
            path="/planos-cobranca"
            element={
              <Layout>
                <PlanosCobranca />
              </Layout>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;