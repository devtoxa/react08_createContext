import React from 'react'
import './DiaryItem.css'
import {getEmotionImgById} from "../util.jsx";
import Button from './Button';
import { useNavigate } from 'react-router-dom';

function DiaryItem({id, date,content,emotionId }) {
  const navigate = useNavigate();
  //수정하기
  const goEdit =()=>{
     navigate(`/edit/${id}`)
  }
   //상세하기
  const goDetail =()=>{
     navigate(`/diary/${id}`)
  }
  return (
    <div className="DiaryItem">
      <div>
        <img src={getEmotionImgById(emotionId)}  alt={`emotion${emotionId}`} />
      </div>
      <div className='info_section' onClick={goDetail}>
        <div className='date_wrapper'>
          {new Date(date).toLocaleDateString()}
        </div>
        <div className='content_wrapper'>
          {content.slice(0,25)}
        </div>
      </div>
      <div className='button_section'>
        <Button text={'수정하기'} onClick={goEdit} />
      </div>
    </div>
  )
}

export default DiaryItem