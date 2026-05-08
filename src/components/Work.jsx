import React from 'react';
// 이 컴포넌트는 두 정수를 전달받아서 그 합계를 계산하여 다시 되돌리는 용도이다
const Work = (props) => {
  const total = props.num1 + props.num2;
  return <p>{total}</p>;
};

export default Work;
