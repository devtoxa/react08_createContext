import React, { useContext, useEffect, useState } from 'react'
import { DiaryStateContext } from '../App'
import { useNavigate } from 'react-router-dom'

function useDiary(id) {
  const navigate = useNavigate()
  const data = useContext(DiaryStateContext)
  const [diary, setDiary] = useState()

  useEffect(() => {
    const matchDiary = data.find((it) => String(it.id) === String(id))
    if (matchDiary) {
      setDiary(matchDiary)
    } else {
      navigate("/", { replace: true })
    }
  }, [])
  return diary
}

export default useDiary