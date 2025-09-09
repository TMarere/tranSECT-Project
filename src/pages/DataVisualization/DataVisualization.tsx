import React from 'react';
import beach1 from "../Images/Beach1.jpg";
import beach2 from "../Images/Beach2.jpg";
//import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import dalLogo from "../Images/Dal-Logo.jpg";
import escomLogo from "../Images/ESCOM-Logo.jpg";
import { routes } from '@/navigation/routes';
import "../../universal_css.css";
const DataVisualization: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className='dv-container'> 
            <button
          className="db-button"
          onClick={() =>
            navigate(
              routes.find((route) => route.path === "/dashboard")?.path ||
              "/"
            )
          }
        >
          Back
        </button>
            
            <div className='dv-body'>
                <h1 className='dataTitle'>Data Visualization</h1>
                <img className='image1' src={beach1} height={220} alt="Beach 1" />
                <p className='data1'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eget dictum neque. 
                    Nullam vel pharetra ipsum. Etiam malesuada, ante eget auctor volutpat, lacus lorem fringilla quam, 
                    vitae dictum nunc tortor vel neque. Donec vel lorem pellentesque, bibendum enim vel, porttitor orci. 
                    Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
                    Integer condimentum, nisi eu interdum scelerisque, diam elit tincidunt diam, 
                    nec euismod sem libero vitae nibh. Nulla auctor suscipit convallis. Vivamus vulputate orci odio, 
                    non imperdiet lectus sagittis nec. Aenean quam quam, pellentesque et lacinia auctor, rhoncus ut erat. 
                    Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
                    Suspendisse odio risus, pretium venenatis nibh sed, semper cursus tellus. Etiam consectetur, 
                    turpis et tincidunt laoreet, erat massa gravida est, id tristique tellus libero ut odio. 
                    Vivamus non vehicula augue.</p>
                <img className='image2' src={beach2} height={220} alt="Beach 2" />
                <p className='data2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eget dictum neque. 
                    Nullam vel pharetra ipsum. Etiam malesuada, ante eget auctor volutpat, lacus lorem fringilla quam, 
                    vitae dictum nunc tortor vel neque. Donec vel lorem pellentesque, bibendum enim vel, porttitor orci. 
                    Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
                    Integer condimentum, nisi eu interdum scelerisque, diam elit tincidunt diam, 
                    nec euismod sem libero vitae nibh. Nulla auctor suscipit convallis. Vivamus vulputate orci odio, 
                    non imperdiet lectus sagittis nec. Aenean quam quam, pellentesque et lacinia auctor, rhoncus ut erat. 
                    Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
                    Suspendisse odio risus, pretium venenatis nibh sed, semper cursus tellus. Etiam consectetur, 
                    turpis et tincidunt laoreet, erat massa gravida est, id tristique tellus libero ut odio. 
                    Vivamus non vehicula augue.</p>
            </div>
            <div className="footer">
                <img className='dal-logo' src={dalLogo} height={50}/>
                <img className='escom-logo' src={escomLogo} height={50}/>
            </div>
        </div>
    );
};

export default DataVisualization;
