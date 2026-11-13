import React, { useContext } from 'react'
import Header from '../component/Header'
import Editor from '../component/Editor'
import { useNavigate, useParams } from 'react-router-dom'
import useDiary from '../hooks/useDiary';
import Button from '../component/Button';
import { DiaryDispatchContext } from '../App';

function Edit() {
  const {onUpdate,onDelete} = useContext(DiaryDispatchContext)
  const navigate = useNavigate();
  const {id}  = useParams()   // 라우터에서 '/edit/:id'
   //커스텀 훅 : 사용자가 만든 후(반드시 use 라는 명칭을 앞에 사용해야 함)
  const data = useDiary(id)   //수정하기 위해 화면에 보여줄 데이터 가져오기
  const goBack=()=>{
      navigate(-1)
  }
  const onClickDelete=()=>{
     if(confirm('정말 삭제할까요? 복구되지 않아요!!!')){
        onDelete(id)
        navigate('/')
     }
  }
  //수정하기
  const onSubmit= (data)=>{
    if(confirm('일기를 정말 수정할까요?')){
      const {date, content, emotionId} = data
      console.log(`정말 수정 아이디 : ${id}`)
      onUpdate(id,date, content,emotionId)
      navigate("/", {replace:true})
    }
  }
  return (
    <div>
      <Header  title={'일기 수정하기'} 
       leftChild = {<Button  text = "< 뒤로가기" 
                                  onClick = {goBack}/> }
                
       rightChild = {<Button  type={'negative'} text = "삭제" 
                              onClick = {onClickDelete}/>}
       />               
      <Editor initData={data} onSubmit={onSubmit} />


    </div>
  )
}

export default Edit