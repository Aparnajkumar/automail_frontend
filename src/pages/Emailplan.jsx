import { useState, useEffect } from 'react';
import { Calendar, Mail, Clock, Plus, Trash2, Send } from 'lucide-react';
import { createEmailAPI, deleteEmailAPI, getAllEmailsAPI } from '../services/allapi';

export default function EmailPlanSystem() {
  const [emails, setEmails] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    recipient: '',
    subject: '',
    body: '',
    scheduledTime: '',
    scheduledDate: ''
  });

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      scheduledDate: getTomorrowDate()
    }));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit =async () => {
    if (!formData.recipient || !formData.subject || !formData.body || !formData.scheduledTime || !formData.scheduledDate) {
      alert('Please fill in all fields');
      return;
    }
    
    const newEmail = {
      id: Date.now(),
      ...formData,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };

    await createEmailAPI(formData);
    await fetchEmails();

    setFormData({
      recipient: '',
      subject: '',
      body: '',
      scheduledTime: '',
      scheduledDate: getTomorrowDate()
    });
    setShowForm(false);
  };

  

  const formatDateTime = (date, time) => {
    const dateObj = new Date(`${date}T${time}`);
    return dateObj.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const deleteEmail = async (id) => {
  try {
    await deleteEmailAPI(id);
    await fetchEmails();
  } catch (error) {
    console.error('Failed to delete email', error);
  }
};


  useEffect(() => {
  fetchEmails();
}, []);

const fetchEmails = async () => {
  try {
    const response = await getAllEmailsAPI();
    setEmails(response.data || []); 
  } catch (error) {
    console.error("Failed to fetch emails", error);
    setEmails([]); 
  }
};


  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-600 p-3 rounded-xl">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Auto Email Planner</h1>
                <p className="text-gray-600">Schedule emails </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors shadow-md"
            >
              <Plus className="w-5 h-5" />
              New Email
            </button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Schedule New Email</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recipient Email
                </label>
                <input
                  type="email"
                  name="recipient"
                  value={formData.recipient}
                  onChange={(e) => handleInputChange(e.target)}
                  placeholder="recipient@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => handleInputChange(e.target)}
                  placeholder="Email subject"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Body
                </label>
                <textarea
                  name="body"
                  value={formData.body}
                  onChange={(e) => handleInputChange(e.target)}
                  rows="6"
                  placeholder="Write your email content here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Date
                  </label>
                  <input
                    type="date"
                    name="scheduledDate"
                    value={formData.scheduledDate}
                    onChange={(e) => handleInputChange(e.target)}
                    min={getTomorrowDate()}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Time
                  </label>
                  <input
                    type="time"
                    name="scheduledTime"
                    value={formData.scheduledTime}
                    onChange={(e) => handleInputChange(e.target)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                >
                  Schedule Email
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">Scheduled Emails ({emails.length})</h2> */}
<h2>Scheduled Emails ({emails?.length || 0})</h2>
          {emails.length === 0 ? (
            <div className="text-center py-12">
              <Send className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No emails scheduled yet</p>
              <p className="text-gray-400 mt-2">Click "New Email" to schedule your first email</p>
            </div>
          ) : (
            <div className="space-y-4">
              {emails.map((email) => (
                <div
                  key={email.id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full">
                          {email.status}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDateTime(email.scheduledDate, email.scheduledTime)}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800">{email.subject}</h3>
                      <p className="text-sm text-gray-600 mt-1">To: {email.recipient}</p>
                    </div>
                    <button
                      onClick={() => deleteEmail(email.id)}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 mt-3">
                    <p className="text-gray-700 text-sm whitespace-pre-wrap">{email.body}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}