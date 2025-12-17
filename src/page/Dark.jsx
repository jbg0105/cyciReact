import { useState } from 'react';
import { useNavigate } from 'react-router-dom';



export default function Dark() {

    const [다크모드, set다크모드] = useState(true);

    const 페이지이동 = useNavigate();
    return (

        <div style={{
            width: '100vw',
            height: '100vh',
            backgroundColor: 다크모드 ? 'white' : 'black',
            color: 다크모드 ? 'black' : 'white'
        }}>
            <span className='home1' >Home으로</span>
            <input className='home2' type="button" value="다크모드 변경"
                onClick={() => set다크모드(!다크모드)} />
            <input type="button" value="Home으로 이동하기" onClick={() => {
                페이지이동('/');
            }} />
            <h1 className='home3'>Hello World</h1>
        </div>
    )
}