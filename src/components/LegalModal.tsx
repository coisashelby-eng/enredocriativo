import React from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/enredoData';

interface LegalModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const isTerms = type === 'terms';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-xl flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isTerms ? 'Termos de Uso' : 'Política de Privacidade'}
    >
      <div className="w-full max-w-lg rounded-[28px] enredo-glass-strong p-6 sm:p-7 border border-[#EDE6CF]/20 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EDE6CF]/15">
          <h2 className="font-display font-bold text-xl text-[#EDE6CF]">
            {isTerms ? 'Termos de Uso e Condições do Serviço' : 'Política de Privacidade'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-9 h-9 rounded-full enredo-glass flex items-center justify-center text-[#EDE6CF] hover:border-[#B5E34B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isTerms ? (
          <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#EDE6CF]/80 leading-relaxed">
            <p>
              <strong className="text-[#EDE6CF]">1. Criação e Prévia sem Pagamento Antecipado:</strong> A{' '}
              {BRAND_CONFIG.name} desenvolve músicas personalizadas a partir das informações enviadas pelo cliente. O cliente recebe uma prévia pelo WhatsApp antes de decidir pela contratação final.
            </p>
            <p>
              <strong className="text-[#EDE6CF]">2. Processo Criativo e Inteligência Artificial:</strong> Utilizamos ferramentas de inteligência artificial aliadas a um processo criativo autoral de roteirização, personalização e revisão para a produção das músicas e dos retratos do miniensaio digital.
            </p>
            <p>
              <strong className="text-[#EDE6CF]">3. Ajustes e Entrega:</strong> Ambos os planos incluem uma rodada de ajustes pontuais conforme as condições confirmadas no atendimento. Após a confirmação do pagamento, os arquivos finais são entregues digitalmente via WhatsApp.
            </p>
            <p>
              <strong className="text-[#EDE6CF]">4. Miniensaio Digital:</strong> Disponível exclusivamente como complemento integrante do plano Enredo Memórias, produzido a partir de fotografias autorizadas fornecidas pelo cliente.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#EDE6CF]/80 leading-relaxed">
            <p>
              <strong className="text-[#EDE6CF]">1. Coleta Mínima de Dados:</strong> Coletamos apenas as informações estritamente necessárias para personalizar a sua música (destinatário, ocasião, história e preferências musicais).
            </p>
            <p>
              <strong className="text-[#EDE6CF]">2. Proteção das Histórias e Fotografias:</strong> Suas histórias pessoais, nomes, respostas do formulário e fotografias não são compartilhados com plataformas publicitárias e são utilizados exclusivamente para a criação do seu pedido.
            </p>
            <p>
              <strong className="text-[#EDE6CF]">3. Divulgação Autorizada:</strong> A {BRAND_CONFIG.name} jamais divulga histórias, músicas, imagens ou vídeos de reações de clientes sem autorização prévia e expressa.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#EDE6CF]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm enredo-pill-cta cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};
