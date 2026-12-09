import { useEffect } from 'react'

const BASE_TITLE = 'Sabor de Mesa'

// Atualiza o título da aba a cada página, o que ajuda na navegação,
// no histórico do navegador e na acessibilidade (leitores de tela).
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE
  }, [title])
}
