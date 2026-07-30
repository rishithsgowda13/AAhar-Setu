import React, { useState, useEffect } from 'react';
import { Card } from '../../components/ui/Card/Card';
import { Button } from '../../components/ui/Button/Button';
import { 
  Package, Users, Utensils, Plus
} from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import { supabase } from '../../../lib/supabase';

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [donationsList, setDonationsList] = useState<any[]>([]);
  const [stats, setStats] = useState({
    foodsPosted: 0,
    peopleHelped: 0,
    foodSavedKg: 0,
    completedRescues: 0
  });

  useEffect(() => {
    const fetchDonorData = async () => {
      try {
        const { data: dbDonations } = await supabase
          .from('donations')
          .select('*, profiles(organization_name)')
          .order('created_at', { ascending: false });

        const localDonations = JSON.parse(localStorage.getItem('as_local_donations') || '[]');
        const allDonations = [...(dbDonations || []), ...localDonations];

        setDonationsList(allDonations);

        let totalFoodsPosted = allDonations.length;
        let totalPeopleHelped = 0;
        let totalKg = 0;
        let completed = 0;

        allDonations.forEach((d: any) => {
          const qty = parseInt(d.quantity_value) || 1;
          totalPeopleHelped += qty;

          if (d.quantity_unit === 'kg') {
            totalKg += qty;
          } else {
            totalKg += qty * 0.4;
          }

          if (d.status === 'completed' || d.status === 'delivered') {
            completed++;
          }
        });

        setStats({
          foodsPosted: totalFoodsPosted,
          peopleHelped: totalPeopleHelped,
          foodSavedKg: Math.round(totalKg),
          completedRescues: completed
        });
      } catch (err) {
        console.warn("Error fetching donor dashboard data:", err);
      }
    };

    fetchDonorData();

    const channel = supabase.channel('donor_dashboard_sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, fetchDonorData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'claims' }, fetchDonorData)
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Donor <span className="gradient-text">Dashboard</span></h1>
          <p className="page-subtitle">Real-time track of your food donations & people helped in the community.</p>
        </div>
        <Button className="donate-now-btn" onClick={() => navigate('/upload')}>
          <Plus size={18} style={{ marginRight: '6px' }} /> Donate Food
        </Button>
      </div>

      {/* Primary Real Data Metric Cards */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', margin: '24px 0' }}>
        <Card className="kpi-card" style={{ borderLeft: '4px solid #4F633D', padding: '24px' }}>
          <div className="kpi-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="kpi-icon-badge" style={{ background: 'rgba(79, 99, 61, 0.1)', color: '#4F633D', padding: '12px', borderRadius: '12px' }}>
              <Package size={26} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4F633D', background: 'rgba(79, 99, 61, 0.08)', padding: '4px 10px', borderRadius: '20px' }}>Real Data</span>
          </div>
          <div className="kpi-content" style={{ marginTop: '16px' }}>
            <div className="kpi-value-text" style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1e293b' }}>
              {stats.foodsPosted} <span style={{ fontSize: '1.1rem', fontWeight: 500, color: '#64748b' }}>Donations</span>
            </div>
            <div className="kpi-label-text" style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600, marginTop: '4px' }}>
              Foods Posted / Donated
            </div>
          </div>
        </Card>

        <Card className="kpi-card" style={{ borderLeft: '4px solid #8BA194', padding: '24px' }}>
          <div className="kpi-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="kpi-icon-badge" style={{ background: 'rgba(139, 161, 148, 0.15)', color: '#2d3a24', padding: '12px', borderRadius: '12px' }}>
              <Users size={26} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#2d3a24', background: 'rgba(139, 161, 148, 0.15)', padding: '4px 10px', borderRadius: '20px' }}>Impact</span>
          </div>
          <div className="kpi-content" style={{ marginTop: '16px' }}>
            <div className="kpi-value-text" style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1e293b' }}>
              {stats.peopleHelped} <span style={{ fontSize: '1.1rem', fontWeight: 500, color: '#64748b' }}>People</span>
            </div>
            <div className="kpi-label-text" style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600, marginTop: '4px' }}>
              Number of People Helped
            </div>
          </div>
        </Card>

        <Card className="kpi-card" style={{ borderLeft: '4px solid #22c55e', padding: '24px' }}>
          <div className="kpi-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="kpi-icon-badge" style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '12px', borderRadius: '12px' }}>
              <Utensils size={26} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#22c55e', background: 'rgba(34, 197, 94, 0.1)', padding: '4px 10px', borderRadius: '20px' }}>Weight</span>
          </div>
          <div className="kpi-content" style={{ marginTop: '16px' }}>
            <div className="kpi-value-text" style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1e293b' }}>
              {stats.foodSavedKg} <span style={{ fontSize: '1.1rem', fontWeight: 500, color: '#64748b' }}>kg</span>
            </div>
            <div className="kpi-label-text" style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600, marginTop: '4px' }}>
              Food Saved From Waste
            </div>
          </div>
        </Card>
      </div>

      {/* Real-time Donated Foods Table */}
      <Card style={{ padding: '28px', marginTop: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e293b' }}>My Donated Food Items</h3>
            <p style={{ fontSize: '0.88rem', color: '#64748b', marginTop: '2px' }}>Live list of food posted for rescue</p>
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, padding: '6px 14px', borderRadius: '20px', background: '#f1f5f9', color: '#475569' }}>
            {donationsList.length} Total Items
          </span>
        </div>

        {donationsList.length === 0 ? (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: '#64748b' }}>
            <Package size={40} style={{ opacity: 0.5, marginBottom: '12px' }} />
            <p style={{ fontSize: '1rem', fontWeight: 600 }}>No food donations posted yet.</p>
            <Button size="sm" onClick={() => navigate('/upload')} style={{ marginTop: '12px' }}>
              Post Food Donation Now
            </Button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  <th style={{ padding: '12px 16px' }}>Food Item</th>
                  <th style={{ padding: '12px 16px' }}>Quantity</th>
                  <th style={{ padding: '12px 16px' }}>Category</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px' }}>Expiry Time</th>
                </tr>
              </thead>
              <tbody>
                {donationsList.map((item, idx) => (
                  <tr key={item.id || idx} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.95rem' }}>
                    <td style={{ padding: '16px', fontWeight: 700, color: '#1e293b' }}>
                      {item.food_name || 'Food Item'}
                    </td>
                    <td style={{ padding: '16px', color: '#475569' }}>
                      {item.quantity_value || 1} {item.quantity_unit || 'portions'}
                    </td>
                    <td style={{ padding: '16px', color: '#475569' }}>
                      {item.category || 'General'}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        background: item.status === 'completed' || item.status === 'delivered' ? 'rgba(34, 197, 94, 0.12)' : 'rgba(59, 130, 246, 0.12)',
                        color: item.status === 'completed' || item.status === 'delivered' ? '#16a34a' : '#2563eb'
                      }}>
                        {item.status === 'available' ? 'Available' : item.status === 'completed' ? 'Delivered' : 'Claimed'}
                      </span>
                    </td>
                    <td style={{ padding: '16px', color: '#64748b', fontSize: '0.88rem' }}>
                      {item.expiry_time ? new Date(item.expiry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Today'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
