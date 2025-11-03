interface WhatsAppButtonProps {
  onClick: () => void;
}

export default function WhatsAppButton({ onClick }: WhatsAppButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center p-0 border-0 cursor-pointer"
      aria-label="Abrir WhatsApp"
      title="Enviar mensagem via WhatsApp"
    >
      <img 
        src="/whatsapp-icon.ico" 
        alt="WhatsApp" 
        className="w-8 h-8"
      />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
    </button>
  );
}
