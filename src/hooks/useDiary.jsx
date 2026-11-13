import { useContext, useEffect } from "react"
import { DiaryStateContext } from './../App';
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function useDiary({ id }) {
    const data = useContext(DiaryStateContext)
    const [diary, setDiary] = useState()
    const navigate = useNavigate()
    useEffect(() => {
        const matchDiary = data.find((it) => {
            String(it.id) === String(id)
        })
        if (matchDiary) {
            setDiary(matchDiary)
        } else {
            navigate("/", { replace: true })
        }
    }, [])
    return diary
}

export default useDiary