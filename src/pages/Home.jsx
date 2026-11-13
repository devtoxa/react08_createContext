import React, { useContext, useEffect, useState } from 'react'
import Header from '../component/Header'
import Button from '../component/Button'
import {getMonthRangeByDate} from '../util.jsx'
import { DiaryStateContext } from '../App.jsx'
import DiaryList from '../component/DiaryList.jsx'

function Home() {
  const data = useContext(DiaryStateContext)
  const [pivotDate, setPivotDate] = useState(new Date())
  const [filteredData, setFilteredData] = useState([])

  const headerTitle
        = `${pivotDate.getFullYear()} 년 ${pivotDate.getMonth()+1} 월`

   useEffect(()=>{
      if(data.length > 1){
        const {beginTimeStamp,endTimeStamp} = getMonthRangeByDate(pivotDate)
        setFilteredData(
          data.filter((it)=>beginTimeStamp <=it.date && it.date <=endTimeStamp)
        )
      }else{
        filteredData([])
      }
   },[data,pivotDate])    
   
   const onDecreaseMonth = ()=>{
    console.log(`onDecreaseMonth`)
      setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth()-1))
   }
   const onIncreaseMonth = ()=>{
    console.log(`onIncreaseMonth`)
      setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth()+1))
   }
  return (
    <div>
      <Header title={headerTitle}
      leftChild = {<Button text={"<"}  onClick={onDecreaseMonth} />}
      rightChild = {<Button text={">"} onClick={onIncreaseMonth} />} />
      <DiaryList  data={filteredData}/>
    </div>
  )
}

export default Home