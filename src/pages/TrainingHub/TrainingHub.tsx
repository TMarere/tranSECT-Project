import type { FC } from 'react';
import React, { useState, useEffect } from 'react';
import { Page } from '@/components/Page.tsx';

import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';

import { db } from '../AdminPage/firebaseconfig';
import { collection, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { routes } from '@/navigation/routes';

import '@/universal_css.css';

import escomLogo from '../Images/ESCOM-Logo.jpg';
import dalLogo from '../Images/Dal-Logo.jpg';


console.log('NODE_ENV:', process.env.NODE_ENV);
function BackButton() {
  const navigate = useNavigate();
  return (
     <button
        className='dv-button'
          onClick={() =>
            navigate(
              routes.find((route) => route.path === "/dashboard")?.path || "/"
            )
          }
        >
          Back
        </button>
  );
}

type Content = {
  type: 'pdf' | 'video';
  src: string;
};

export const IndexPage: FC = () => {
 // const navigate = useNavigate();

  const [readingMap, setreadingMap] = useState<any[]>([]);
  const [videoMap, setvideoMap] = useState<any[]>([]);
  const [manualMap, setmanualMap] = useState<any[]>([]);
  const [linkMap, setlinkMap] = useState<any[]>([]);
  const [content, setContent] = useState<Content | null>(null);

  const reading = collection(db, 'reading');
  const videos = collection(db, 'video');
  const manuals = collection(db, 'manual');
  const links = collection(db, 'url');

  useEffect(() => {
    const fetchData = async () => {
      const readData = await getDocs(reading);
      const videoData = await getDocs(videos);
      const manualData = await getDocs(manuals);
      const linkData = await getDocs(links);

      setreadingMap(readData.docs.map((doc) => doc.data()));
      setvideoMap(videoData.docs.map((doc) => doc.data()));
      setmanualMap(manualData.docs.map((doc) => doc.data()));
      setlinkMap(linkData.docs.map((doc) => doc.data()));
    };

    fetchData();
  }, []);


  const ReadingsDropdown: React.FC<{ setContent: React.Dispatch<React.SetStateAction<Content | null>> }> = ({
    setContent,
  }) => (
    <DropdownButton id="readings-dropdown" title="Readings" drop="down-centered" variant="outline-info" className='dropdown-bttn'>
      {readingMap.map((map, index) => (
        <Dropdown.Item
          key={index}
          onClick={() => setContent({ type: 'pdf', src: map.url })}  // Update content state on item click
          className='drop-item'
        >
          {map.name}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  );


  const VideosDropdown: React.FC<{ setContent: React.Dispatch<React.SetStateAction<Content | null>> }> = ({
  }) => (
    <DropdownButton id="videos-dropdown" title="Videos" drop="down-centered" variant="outline-info">
      {videoMap.map((map, index) => (
        <Dropdown.Item
          key={index}
          onClick={() => setContent({ type: 'video', src: map.url })}  // Update content state on item click
          className='drop-item'
        >
          {map.name}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  );

  const LinksDropdown: React.FC = () => (
    <DropdownButton id="links-dropdown" title="Links" drop="down-centered" variant="outline-info" className='dropdown-bttn'>
      {linkMap.map((map, index) => (
        <Dropdown.Item key={index} href={map.url} target="_blank" className='drop-item'>
          {map.name}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  );

  const ManualsDropdown: React.FC<{ setContent: React.Dispatch<React.SetStateAction<Content | null>> }> = ({
  }) => (
    <DropdownButton id="manuals-dropdown" title="Manuals" drop="down-centered" variant="outline-info" className='dropdown-bttn'>
      {manualMap.map((map, index) => (
        <Dropdown.Item
          key={index}
          onClick={() => setContent({ type: 'pdf', src: map.url })}  // Update content state on item click
          className='drop-item'
        >
          {map.name}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  );

  return (
    <Page back={false}>
      <body className="th-body">
        <div className="back-btn-container">
          <BackButton />
        </div>

        <div className="dashboard">
          <h1 className="header1">Training Hub</h1>

          <div className="dropdown-items">
            <p className="dropdown">
              <ReadingsDropdown setContent={setContent} />
            </p>
            <p className="dropdown">
              <VideosDropdown setContent={setContent} />
            </p>
            <p className="dropdown">
              <LinksDropdown />
            </p>
            <p className="dropdown">
              <ManualsDropdown setContent={setContent} />
            </p>
          </div>

          <div className="content-container">
            {content?.type === 'pdf' && <iframe src={content.src} width="80%" height="500px" />}
            {content?.type === 'video' && <video src={content.src} controls width="80%" height="500px" />}
          </div>

          <div className="footer">
            <img className="dal-logo" src={dalLogo} height={50} />
            <img className="escom-logo" src={escomLogo} height={50} />
          </div>
        </div>
      </body>
    </Page>
  );
};
