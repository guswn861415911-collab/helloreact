import { useState } from 'react';

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  console.log(isDarkMode);
  return (
    <div className={`theme-box ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* 클래스 이름을 자동으로 바꿔주게 */}
      <h2>{isDarkMode ? '어두운' : '밝은'}</h2>
      {/* ▲ 삼항 연산자 : 조건에 따라 둘 중 하나를 고르는 문법 */}
      <p>상태값(isDarkMode) : {isDarkMode.toString()}</p>

      <button onClick={toggleTheme} className='toggle-btn'>
        {isDarkMode ? '어두운화면' : '밝은화면'}
      </button>
    </div>
  );
};

export default DarkModeToggle;
