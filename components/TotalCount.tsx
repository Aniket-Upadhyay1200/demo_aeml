"use client";   

import Data from './data.json';
import { useState } from 'react';

export default function TotalCount() {
    const data = Data.totalCount;
const [fromDate, setFromDate]= useState<string>('');
const [toDate, setToDate]= useState<string>('');
const [showDC, setShowDC]= useState<boolean>(false);
const [showRC, setShowRC]= useState<boolean>(false);

    const filterData= data.filter((item)=>{
    const date = new Date(item.Date);
    const from= fromDate? new Date(fromDate): null;
    const to= toDate? new Date(toDate): null;

    //filter by date
    const withinData= (!from || date>=from) && (!to || date<=to);

    //Filter by Code
    const showByCode=(showDC && item.Code=="DC") || (showRC && item.Code=="RC");

    return withinData && showByCode
});

return(
    <div>
        <div>
            <h3>Total Count Table</h3>
        <div>
            <label>From Date</label>
            <input type="date" value={fromDate} onChange={(e)=>setFromDate(e.target.value)}/>    
        </div>
        <div>
        <label>To Date</label>
        <input type="date" value={toDate} onChange={(e)=>setToDate(e.target.value)}/>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showRC}
            onChange={() => setShowRC(!showRC)}
          />
          <label>Show RC</label>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showDC}
            onChange={() => setShowDC(!showDC)}
          />
          <label>Show DC</label>
        </div>
    </div>
        <table>
        <thead>
            <tr>
                <th>Date</th>
                <th>Meter ID</th>
                <th>Type</th>
                <th>Status</th>
                <th>Reason</th>
                <th>At MDM</th>

            </tr>
        </thead>
        <tbody>
            {filterData.length===0?(
                <tr>
                    <td>No results</td>
                </tr>
            ):(
                filterData.map((item,i)=>(
                    <tr>
                        <td>{item.Date}</td>
                        <td>{item.MeterID}</td>
                        <td>{item.Code}</td>
                        <td>{item.Status}</td>
                        <td>{item.Reason}</td>
                        <td>{item.AtMDM}</td>
                    </tr>
                ))
            )}
        </tbody>
       </table>
    </div>
    
)

}

