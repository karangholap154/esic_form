import React, { useState, useRef } from 'react';
import DataTable from 'react-data-table-component';
import { Upload, Trash2 } from 'lucide-react';

import InputField from '../components/InputField';
import SelectField from '../components/SelectField';
import FileUploadInline from '../components/FileUploadInline';
import TextareaField from '../components/TextareaField';
import SectionCard from '../components/SectionCard';
import Navbar from '../components/Navbar';

function Home() {
  const [familyMembers, setFamilyMembers] = useState([{ id: 1, residingWith: '' }]);
  const [empCode, setEmpCode] = useState('');

  const addFamilyMember = () => {
    setFamilyMembers([...familyMembers, { id: Date.now(), residingWith: '' }]);
  };

  const removeFamilyMember = (id) => {
    setFamilyMembers(familyMembers.filter(member => member.id !== id));
  };

  const handleFamilyChange = (id, field, value) => {
    setFamilyMembers(familyMembers.map(member =>
      member.id === id ? { ...member, [field]: value } : member
    ));
  };

  const columns = [
    {
      name: <div className="whitespace-normal break-words py-2">Sr.No</div>,
      selector: (row, index) => index + 1,
      width: '70px',
      center: true,
    },
    {
      name: <div className="whitespace-normal break-words py-2">Family Member Name<span className="text-red-500 ml-1">*</span></div>,
      cell: (row) => (
        <input 
          type="text" 
          placeholder="Type name..." 
          required 
          value={row.name || ''}
          onChange={(e) => handleFamilyChange(row.id, 'name', e.target.value)}
          className="w-full bg-transparent hover:bg-gray-50 focus:bg-blue-50 border-0 focus:ring-0 focus:outline-none px-3 py-2 text-sm transition-colors rounded-md placeholder-gray-400" 
        />
      ),
      minWidth: '220px',
    },
    {
      name: <div className="whitespace-normal break-words py-2">Date of Birth<span className="text-red-500 ml-1">*</span></div>,
      cell: (row) => (
        <input 
          type="date" 
          title="DD/MM/YYYY" 
          required 
          value={row.dob || ''}
          onChange={(e) => handleFamilyChange(row.id, 'dob', e.target.value)}
          className="w-full bg-transparent hover:bg-gray-50 focus:bg-blue-50 border-0 focus:ring-0 focus:outline-none px-3 py-2 text-sm text-gray-600 transition-colors rounded-md" 
        />
      ),
      width: '180px',
    },
    {
      name: <div className="whitespace-normal break-words py-2">Relationship With Employee<span className="text-red-500 ml-1">*</span></div>,
      cell: (row) => (
        <input 
          type="text" 
          placeholder="e.g. Spouse" 
          required 
          value={row.relation || ''}
          onChange={(e) => handleFamilyChange(row.id, 'relation', e.target.value)}
          className="w-full bg-transparent hover:bg-gray-50 focus:bg-blue-50 border-0 focus:ring-0 focus:outline-none px-3 py-2 text-sm transition-colors rounded-md placeholder-gray-400" 
        />
      ),
      width: '140px',
    },
    {
      name: <div className="whitespace-normal break-words py-2">Whether Residing With Him/Her<span className="text-red-500 ml-1">*</span></div>,
      cell: (row) => (
        <select
          className="w-full bg-transparent hover:bg-gray-50 focus:bg-blue-50 border-0 focus:ring-0 focus:outline-none px-3 py-2 text-sm transition-colors rounded-md text-gray-700"
          required
          value={row.residingWith || ''}
          onChange={(e) => handleFamilyChange(row.id, 'residingWith', e.target.value)}
        >
          <option value="" disabled>Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      ),
      width: '130px',
    },
    {
      name: (
        <div className="flex flex-col w-full py-2">
          <div className="text-center pb-1 border-b border-white/50 w-full font-medium whitespace-normal break-words">If No State Place of Residence</div>
          <div className="flex w-full pt-1">
            <div className="w-1/2 text-center whitespace-normal break-words border-r border-white/50">Town</div>
            <div className="w-1/2 text-center whitespace-normal break-words">State</div>
          </div>
        </div>
      ),
      cell: (row) => (
        <div className="flex items-center gap-2 w-full py-1">
          <input
            type="text"
            required={row.residingWith === 'No'}
            disabled={row.residingWith === 'Yes'}
            value={row.town || ''}
            onChange={(e) => handleFamilyChange(row.id, 'town', e.target.value)}
            placeholder="Town"
            className="w-1/2 bg-transparent hover:bg-gray-50 focus:bg-blue-50 border-0 focus:ring-0 focus:outline-none px-2 py-2 text-sm disabled:hover:bg-transparent disabled:text-gray-400 transition-colors rounded-md placeholder-gray-400"
          />
          <div className="h-8 w-px bg-gray-200 shrink-0"></div>
          <input
            type="text"
            required={row.residingWith === 'No'}
            disabled={row.residingWith === 'Yes'}
            value={row.state || ''}
            onChange={(e) => handleFamilyChange(row.id, 'state', e.target.value)}
            placeholder="State"
            className="w-1/2 bg-transparent hover:bg-gray-50 focus:bg-blue-50 border-0 focus:ring-0 focus:outline-none px-2 py-2 text-sm disabled:hover:bg-transparent disabled:text-gray-400 transition-colors rounded-md placeholder-gray-400"
          />
        </div>
      ),
      width: '300px',
    },
    {
      name: <div className="whitespace-normal break-words py-2">Photo (JPG 50–100 KB)<span className="text-red-500 ml-1">*</span></div>,
      cell: (row) => (
        <div className="flex items-center gap-2 py-2 w-full min-w-0">
          <div
            className="relative flex items-center justify-between border border-gray-200 border-dashed rounded-lg px-2.5 py-1.5 bg-white hover:border-blue-400 flex-1 min-w-0"
          >
            <span className="text-xs text-gray-500 ml-1 truncate flex-1 min-w-0 mr-2">{row.photoName || 'Choose JPG'}</span>
            <button type="button" title="Upload" className="bg-blue-50 text-indigo-500 p-1.5 rounded-full text-xs font-medium pointer-events-none shrink-0">
              <Upload className="h-4 w-4" />
            </button>
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              accept=".jpg,.jpeg" 
              required 
              onChange={(e) => {
                const file = e.target.files[0];
                handleFamilyChange(row.id, 'photoName', file ? file.name : '');
              }}
            />
          </div>
          {familyMembers.length > 1 && (
            <button type="button" onClick={() => removeFamilyMember(row.id)} className="relative z-10 text-red-400 hover:text-red-600 p-1 flex-shrink-0">
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
      width: '220px',
    },
  ];

  const customStyles = {
    headRow: {
      style: {
        backgroundColor: '#6366f1', // Indigo 500
        color: '#ffffff',
      },
    },
    headCells: {
      style: {
        fontSize: '13px',
        fontWeight: '500',
        borderRight: '1px solid rgba(255,255,255,0.2)',
        whiteSpace: 'normal',
        wordWrap: 'break-word',
      },
    },
    cells: {
      style: {
        borderRight: '1px solid #e5e7eb', // gray-200
        whiteSpace: 'normal',
        wordWrap: 'break-word',
      },
    },
    table: {
      style: {
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 font-sans pb-12">
      <Navbar />

      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Form Content */}
        <form onSubmit={(e) => { e.preventDefault(); alert('Form Submitted Successfully!'); }} onReset={() => setEmpCode('')}>

          <SectionCard title="Employee Code">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-x-8 gap-y-2">
              <InputField 
                label="Employee Code" 
                name="empCode" 
                placeholder="CW102030" 
                required 
                value={empCode}
                onChange={(e) => setEmpCode(e.target.value.toUpperCase())}
                maxLength={8}
              />
            </div>
          </SectionCard>

          {empCode.length === 8 && (
            <>
              <SectionCard title="Personal Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              <InputField label="Name" name="name" placeholder="John Doe" required />
              <FileUploadInline label="Employee Photo (JPG, 50–100 KB)" name="photo" accept=".jpg,.jpeg" minSizeKB={50} maxSizeKB={100} required />

              <InputField label="Father's / Husband's Name" name="guardianName" placeholder="Father's or Husband's Name" required />
              <InputField label="Date of Birth" type="date" name="dob" required />

              <SelectField label="Gender" name="gender" options={['Male', 'Female']} required />
              <InputField label="Date of Joining" type="date" name="doj" required />

              <SelectField label="Marital Status" name="maritalStatus" options={['Married', 'Unmarried']} required />
              <InputField label="Mobile No (10 digits)" type="tel" name="mobile" placeholder="9876543210" pattern="[0-9]{10}" maxLength="10" minLength="10" required />
            </div>
          </SectionCard>

          <SectionCard title="Address">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              <TextareaField label="Present Address" name="presentAddress" placeholder="" required />
              <TextareaField label="Permanent Address" name="permanentAddress" placeholder="" required />
            </div>
          </SectionCard>

          <SectionCard title="Nominee & Contact">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
              <InputField label="Nominee Name" name="nomineeName" placeholder="" required />
              <InputField label="Relationship" name="nomineeRelation" placeholder="" required />
            </div>
          </SectionCard>

          <SectionCard title="Bank & Identity">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              <InputField label="Bank Account Number" type="text" name="bankAccount" placeholder="" pattern="[0-9]+" required />
              <InputField label="Bank IFSC Code" name="ifsc" placeholder="SBIN0001234" required />

              <InputField label="PAN Card Number" name="pan" placeholder="ABCDE1234F" pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}" required />
              <FileUploadInline label="PAN Card Photo (JPG, 50–100 KB)" name="panPhoto" accept=".jpg,.jpeg" minSizeKB={50} maxSizeKB={100} required />

              <InputField label="Aadhaar Card Number (12 digits)" name="aadhar" placeholder="123412341234" pattern="[0-9]{12}" maxLength="12" minLength="12" required />
            </div>
          </SectionCard>

          <SectionCard
            title="Family Particulars"
            rightAction={
              <button
                type="button"
                onClick={addFamilyMember}
                className="border border-gray-200 bg-white text-gray-800 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors flex items-center"
              >
                <span className="mr-1">+</span> Add Member
              </button>
            }
          >
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <DataTable
                columns={columns}
                data={familyMembers}
                customStyles={customStyles}
                noDataComponent={<div className="p-8 text-gray-500">No family members added.</div>}
                responsive
              />
            </div>
          </SectionCard>

          {/* Bottom Buttons */}
          <div className="mt-8 mb-8 flex justify-end gap-4">
            <button type="reset" className="border border-gray-200 bg-white text-gray-700 px-6 py-2.5 rounded-xl font-medium shadow-sm hover:bg-gray-50 transition-colors text-sm">
              Reset Form
            </button>
            <button type="submit" className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-8 py-2.5 rounded-xl font-medium shadow-[0_4px_14px_0_rgba(100,116,139,0.39)] hover:shadow-[0_6px_20px_rgba(100,116,139,0.23)] hover:opacity-90 transition-all text-sm">
              Submit ESIC Form
            </button>
          </div>
            </>
          )}
        </form>

      </div>
    </div>
  );
}

export default Home;
