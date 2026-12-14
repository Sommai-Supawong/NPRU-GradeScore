import React from 'react'
import Navbar from './Navbar'
import SectionMenu from "../ui/SectionMenu";
const GradeHeader = () => {
  return (
    <div>
      <Navbar />
      <SectionMenu className="mb-4 md:hidden" />
    </div>
  );
}

export default GradeHeader
