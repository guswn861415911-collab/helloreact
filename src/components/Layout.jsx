import React from 'react';
import Head from './Head';
import Footer from './Footer';
import Work from './Work';

const Layout = (props) => {
  return (
    <>
      <Head />
      <p>{props.children}</p>
      <Footer />
    </>
  );
};

export default Layout;
