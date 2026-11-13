import React, { useCallback, useEffect, useState } from 'react'
import './Editor.css'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
import {emotionList,getFormattedDate} from '../util.jsx'
import EmotionItem from './EmotionItem.jsx'

function Editor({initData , onSubmit}) {
  const navigate  = useNavigate();
  const [state, setState] = useState({
     date : getFormattedDate(new Date()),
     emotionId : 3,
     content : ''
   })
   useEffect(()=>{
    console.log("Editor useEffect : " +  initData)
    if(initData){  //수정하기
      setState(
        {
           ...initData,
           date : getFormattedDate(new Date(initData.date))
        }
      )
    }
   },[initData])


  //취소하기 : 이전페이지로 가기
  const handleOnGoBack = () =>{
     navigate(-1)
  }
  //작성완료
  const handleSubmit = () => {
    onSubmit(state);
  }
//감정변경
//useCallback : 컴포넌트가 리렌더될때 내부에 작성된 함수를 다시 생성하지 않도록
//메모이제이션하는 리액트 훅
  const handleChangeEmotion = useCallback((emotionId)=>{
        setState((state) =>({
          ...state,
          emotionId
        }))
  },[])
  //날짜변경
  // const handleChangeDate=(e)=>{
  //   setState(
  //     {
  //       ...state,
  //       date : e.target.value
  //     }
  //   )
  // }//내용변경
  // const handleChangeContent = (e) =>{
  //     setState(
  //     {
  //       ...state,
  //       content : e.target.value
  //     })
  // }
  const handelChange = (e) =>{
      setState(
      {
        ...state,
        [e.target.name] : e.target.value
      })
  }
  return (
    <div className='Editor'>
      <h4>오늘의 날짜</h4>
      <div className='input_wrapper'>
        <input type='date' name='date' value={state.date} onChange={handelChange}/>
      </div>

      <div className="editor_section">
        <h4>오늘의 감정</h4>
        <div className='input_wrapper emotion_list_wrapper'>
          {
            emotionList.map((it)=>(
              <EmotionItem key ={it.id} 
                             {...it} 
                      onClick ={handleChangeEmotion}  
                      isSelected = {state.emotionId === it.id} />  
            ))
          }

        </div>  
      </div>

      <div className='{editor_section}'>
        <h4>오늘의 일기</h4>
        <div className='input_wrapper'>
          <textarea name ='content' placeholder='오늘은 어땠나요?'
           onChange={handelChange} value={state.content}/>
        </div>
      </div>

      <div className='{editor_section bottom_section}'>
        <Button text={"취소하기"} onClick ={handleOnGoBack}  />
        <Button text={"작성 완료"}   type={"positive"}  onClick = {handleSubmit} />
      </div>


    </div>
  )
}

export default Editor