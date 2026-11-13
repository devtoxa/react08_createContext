
import Header from './../../../react08_state/src/component/Header';
import Editor from './../component/Editor';
import { useNavigate, useParams } from 'react-router-dom';
import Button from './../component/Button';
import useDiary from './../hooks/useDiary';

function Edit() {
  const navigate = useNavigate()
  const { id } = useParams() //라우터에서 '/edit/:id'
  // 수정하기 위해 화면에 보여줄 데이터 가져오기
  const data = useDiary(id) //사용자 만든 훅 - 커스텀훅 - 반드시 use라는 명칭을 앞에 사용해야 함
  const goBack = () => {
    navigate.go(-1)
  }
  const onClickDelete = () => {
    navigate.go('/')
  }
  return (
    <div>
      <Header title={'일기 수정하기'} leftChild={<Button text="< 뒤로가기" onClick={goBack}> </Button>} RightChild={<Button type={'negative'} text="삭제" onClick={onClickDelete}> </Button>} />
      <Editor initData={data} />

    </div>
  )
}

export default Edit