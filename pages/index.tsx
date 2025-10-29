import { useEffect, useState } from 'react';
import axios from '../lib/api';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import ChartBar from '../components/Chart';
import TotalCount from '../components/TotalCount';
import ConfirmationFailed from '../components/ConfirmationFailed';
import ConfirmationSuccess from '../components/ConfirmationSuccess';
import ConfirmationPending from '../components/ConfirmationPending';
import RequestSuccessMDM from '../components/RequestSuccessMDM';
import RequestFailedMDM from '../components/RequestFailedMDM';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>({});
  const [failedList, setFailedList] = useState<any[]>([]);
  const [selectedXml, setSelectedXml] = useState<string>('');
  const [showFailedOnly, setShowFailedOnly] = useState(false);
  const [showTotalCountTable,setShowTotalCountTable]= useState<boolean>(false);
  const[showConfirmationFailed,setShowConfirmationFailed] = useState<boolean>(false);
  const[showConfirmationSuccess,setShowConfirmationSuccess] = useState<boolean>(false);
  const[showConfirmationPending,setShowConfirmationPending] = useState<boolean>(false);
  const[showRequestSuccessMDM,setShowRequestSuccessMDM]= useState<boolean>(false);
  const[showRequestFailedMDM,setShowRequestFailedMDM]= useState<boolean>(false);
  

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const metricsRes = await axios.get('/api/dashboard/metrics');
      setMetrics(metricsRes.data);

      const failedRes = await axios.get('/api/dashboard/failed-request-xmls');
      setFailedList(failedRes.data);
    } catch (err) {
      alert('API error: ' + err.message);
    }
  };

  const sendXml = async () => {
    try {
      const res = await axios.post('/api/dashboard/send-confirmation-manually', {
        xml: selectedXml,
      });
      alert('Sent: ' + res.data.status);
      setSelectedXml('');
      fetchDashboard();
    } catch (err) {
      alert('Send failed: ' + err.message);
    }
  };

  return (
    <div>
      <Header />
      <Navbar />

      <div style={{ padding: '2rem' }}>
        <h2 style={{ color: '#2e7d32' }}>Dashboard Overview</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
          maxWidth: '900px',
          margin: '2rem auto',
          cursor: 'pointer'
        }}>
          <div className="p-6 space-y-4">

  <div
    className="cursor-pointer inline-block"
    onClick={() => {
      setShowFailedOnly(false);
      setShowTotalCountTable((prev) => !prev);
    }}
  >
    <Card title="Total" value={metrics.totalRequests || 0} />
  </div>

  
  {showTotalCountTable && (
    <div className="border rounded-lg p-4 bg-white shadow">
      <TotalCount />
    </div>
  )}
</div>
         {/*  <div onClick={() => setShowFailedOnly(false)}><Card title="Total" value={metrics.totalRequests || 0} /></div>*/}


         <div
         onClick={()=>{
          setShowFailedOnly(false);
          setShowConfirmationSuccess((prev)=>!prev);
         }}>
          <Card title="Confirmation Success" value={metrics.successRequests || 0} />
         </div>
         { showConfirmationSuccess && (
          <div><ConfirmationSuccess/></div>
         )}

         {/* <div onClick={() => setShowFailedOnly(false)}><Card title="Confirmation Success" value={metrics.successRequests || 0} /></div>*/}

 
 <div
 onClick={()=>{
  setShowFailedOnly(false);
  setShowConfirmationPending(prev=>!prev);
 }}>
<Card title="Confirmation Pending" value={metrics.pendingConfirmations || 0} />
 </div>
 {showConfirmationPending && (
  <div><ConfirmationPending/></div>
 )}

          {/*<div onClick={() => setShowFailedOnly(false)setShowFailedOnly(false)}><Card title="Confirmation Pending" value={metrics.pendingConfirmations || 0} /></div>*/}

          <div
          onClick={()=>{
            setShowFailedOnly(true);
            setShowConfirmationFailed((prev)=>!prev);
          }}>
            <Card title="Confirmation Failed" value={metrics.confirmationFailedRequests || 0} />
          </div>
          {showConfirmationFailed && (
            <div><ConfirmationFailed/></div>
          )}
          {/*<div onClick={() => setShowFailedOnly(true)}><Card title="Confirmation Failed" value={metrics.confirmationFailedRequests || 0} /></div>*/}

          <div
    className="cursor-pointer inline-block"
    onClick={() => {
      setShowFailedOnly(false);
      setShowRequestSuccessMDM((prev) => !prev);
    }}
  >
    <Card title="Request Success At MDM" value={metrics.totalRequests - metrics.failedRequests || 0} />
  </div>

  
  {showRequestSuccessMDM && (
    <div className="border rounded-lg p-4 bg-white shadow">
      <RequestSuccessMDM />
    </div>
  )}
         {/* <div onClick={() => setShowFailedOnly(false)}><Card title="Request Success At MDM" value={metrics.totalRequests - metrics.failedRequests || 0} /></div>*/}

         <div
          onClick={()=>{
            setShowFailedOnly(false);
            setShowRequestFailedMDM((prev)=>!prev);
          }}>
            <Card title="Request Failed At MDM" value={metrics.failedRequests || 0} />
          </div>
          {showRequestFailedMDM && (
            <div><RequestFailedMDM/></div>
          )}
         

      
        {/*  <div onClick={() => setShowFailedOnly(false)}><Card title="Request Failed At MDM" value={metrics.failedRequests || 0} /></div>*/}
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <ChartBar metrics={metrics} />
        </div>

        {showFailedOnly && (
          <>
            <h3>Failed Confirmation Requests</h3>
            <Table
              headers={['LogId']}
              rows={failedList.map(f => ({ LogId: f.logId, Xml: f.xml }))}
              onView={(xml) => setSelectedXml(xml)}
            />
            {selectedXml && (
              <Modal
                xml={selectedXml}
                setXml={setSelectedXml}
                onClose={() => setSelectedXml('')}
                onSend={sendXml}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
