import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

function useFlashMessage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [message] = useState(location.state?.flashMessage ?? '')

  useEffect(() => {
    if (location.state?.flashMessage) {
      navigate(location.pathname + location.search, {
        replace: true,
        state: null,
      })
    }
  }, [location, navigate])

  return message
}

export default useFlashMessage