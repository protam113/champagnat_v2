// components/Loading.tsx
import React from 'react';
import { CustomImage } from '../design/image.component';

const Loading: React.FC = () => {
  return (
    <div className="loading-container">
      <div className="logo-container">
        <CustomImage
          src="./logo.svg"
          alt="Logo"
          width={128}
          height={128}
          className="logo"
        />
      </div>
    </div>
  );
};

export default Loading;
