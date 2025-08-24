import { useState } from 'react'
import './App.css'
import keo from '../src/assets/img/keo.png'
import bua from '../src/assets/img/bua.png'
import bao from '../src/assets/img/bao.png'
function App() {
  const [chon, setchon] = useState(null);
  const  [may, setmay] = useState(null);
  const [nguoi, setnguoi] = useState(null);
//nhận nút bấm kéo or búa or bao => (i) 
  const kiemtra = (i) => {
  const maychon = Math.floor(Math.random() * 3) + 1; //* 3 tức là hàm math.random này sẽ nhân * 0, 1, 2 
  setmay(maychon);
  setnguoi(i);
  if(i === maychon){
      setchon('Hoà'); 
  } else if (i ===1 && maychon === 2){
    setchon('Thua');
  } else if(i === 2 && maychon === 3){
    setchon('Thua');
  } else if(i === 3 && maychon === 1){
    setchon('Thua');
  }else{
    setchon('Thắng');
  }

  }

  return (
    <>
      <div className="khungchinh">
            <div className="khungmay">
                  <div className="tenmay">Máy</div>
                  <div className="luachonmay">
                    <div className="anh">
                        {may == 1 && <img src={keo} alt="" />}
                        {may == 2 && <img src={bua} alt="" />}
                        {may == 3 && <img src={bao} alt="" />}
                      </div>
                  </div>
            </div>



            <div className="khunghienketqua">
                    <div className="hienthiketqua">
                      {chon === null ? 'chưa có kết quả': `bạn ${chon} máy` } 
                    </div>
                    
            </div>



            <div className="khungnguoichoi">
                    <div className="luachonnguoichoi">
                      <div className="anh">
                        {nguoi === 1 && <img src={keo} alt="" />}
                        {nguoi === 2 && <img src={bua} alt="" />}
                        {nguoi === 3 && <img src={bao} alt="" />}
                      </div>
                    </div>

                    <div className="keobuabao">
                      <button onClick={()=>kiemtra(1)} >Kéo</button>
                      <button onClick={()=>kiemtra(2)}>Búa</button>
                      <button onClick={()=>kiemtra(3)}>Bao</button>
                    </div>

                    <div className="tennguoichoi">user</div>
            </div>




        </div>
    </>
  )
}

export default App
