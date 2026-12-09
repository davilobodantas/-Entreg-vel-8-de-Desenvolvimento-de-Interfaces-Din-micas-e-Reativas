import { useEffect, useState } from 'react'

// Busca dados de uma URL e informa loading/erro. Passe null para não buscar.
//
// O resultado guarda a URL de origem: se ela difere da URL atual, a resposta ainda
// é de uma busca anterior e o estado é tratado como "carregando". Isso evita exibir
// dados velhos e dispensa chamar setState de forma síncrona dentro do efeito.
// O AbortController cancela requisições obsoletas quando o usuário navega rápido.
export function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`O servidor respondeu com erro ${response.status}.`)
        return response.json()
      })
      .then((data) => setResult({ url, data, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setResult({ url, data: null, error: err.message || 'Falha de conexão.' })
        }
      })

    return () => controller.abort()
  }, [url])

  const loading = Boolean(url) && result.url !== url
  const current = result.url === url
  return {
    data: current ? result.data : null,
    error: current ? result.error : null,
    loading,
  }
}
