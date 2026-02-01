import React from 'react';
import { LabResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { Activity, AlertCircle } from './Icons';

interface DashboardProps {
  labData: LabResult[];
}

const Dashboard: React.FC<DashboardProps> = ({ labData }) => {
  if (labData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
        <Activity className="w-16 h-16 mb-4 opacity-50" />
        <h3 className="text-xl font-semibold mb-2">No Data Yet</h3>
        <p className="max-w-md">
          Upload a medical report or type in your lab results in the chat to see them visualized here.
          AvicennAI extracts data automatically.
        </p>
      </div>
    );
  }

  // Helper to determine color based on status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'High': return '#ef4444'; // red-500
      case 'Low': return '#3b82f6'; // blue-500
      case 'Critical': return '#991b1b'; // red-800
      case 'Normal': return '#14b8a6'; // teal-500
      default: return '#94a3b8'; // slate-400
    }
  };

  // Prepare data for simple bar chart - filtering numerical values only
  const chartData = labData.filter(d => typeof d.value === 'number').map(d => ({
    ...d,
    val: d.value as number
  }));

  return (
    <div className="h-full overflow-y-auto p-4 md:p-6 bg-slate-50 space-y-6">
      
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Activity className="text-teal-600" />
          Health Overview
        </h2>
        <p className="text-slate-500 mb-6">Visualized data from your recent conversations and uploads.</p>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 50 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                interval={0} 
                height={60} 
                tick={{ fontSize: 12, fill: '#64748b' }}
              />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getStatusColor(entry.status)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Detailed Results</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Test Name</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Value</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Unit</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Ref. Range</th>
                <th className="py-3 px-2 text-sm font-semibold text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {labData.map((result, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-2 text-slate-800 font-medium">{result.name}</td>
                  <td className="py-3 px-2 text-slate-700">{result.value}</td>
                  <td className="py-3 px-2 text-slate-500 text-sm">{result.unit}</td>
                  <td className="py-3 px-2 text-slate-500 text-sm">{result.referenceRange || '-'}</td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${result.status === 'Normal' ? 'bg-teal-100 text-teal-800' : 
                        result.status === 'High' ? 'bg-red-100 text-red-800' :
                        result.status === 'Low' ? 'bg-blue-100 text-blue-800' :
                        result.status === 'Critical' ? 'bg-red-200 text-red-900 animate-pulse' :
                        'bg-slate-100 text-slate-800'}`}>
                      {result.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800">
          <p className="font-semibold mb-1">Disclaimer</p>
          <p>AvicennAI uses artificial intelligence to interpret data. Always verify these results with your official laboratory report and consult a healthcare professional for diagnosis.</p>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;