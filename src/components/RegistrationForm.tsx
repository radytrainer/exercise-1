import { useState, ChangeEvent, FormEvent } from 'react';
import { Input, Select, Radio, Button } from './UI';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  gender: string;
  email: string;
  phone: string;
  salaryRange: string;
  expectedSalary: string;
}

interface RegistrationFormProps {
  onSubmit: (data: RegistrationData) => void;
}

const initialFormData: RegistrationData = {
  firstName: '',
  lastName: '',
  password: '',
  confirmPassword: '',
  gender: 'male',
  email: '',
  phone: '',
  salaryRange: '',
  expectedSalary: '',
};

const salaryOptions = [
  { value: '30-50k', label: '$30,000 - $50,000' },
  { value: '50-80k', label: '$50,000 - $80,000' },
  { value: '80-120k', label: '$80,000 - $120,000' },
  { value: '120k+', label: '$120,000+' },
];

export const RegistrationForm = ({ onSubmit }: RegistrationFormProps) => {
  const [formData, setFormData] = useState<RegistrationData>(initialFormData);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        <div className="space-y-6">
          <Input type="text" name="firstName" placeholder="First Name *" required value={formData.firstName} onChange={handleChange} />
          <Input type="text" name="lastName" placeholder="Last Name *" required value={formData.lastName} onChange={handleChange} />
          <Input type="password" name="password" placeholder="Password *" required value={formData.password} onChange={handleChange} />
          <Input type="password" name="confirmPassword" placeholder="Confirm Password *" required value={formData.confirmPassword} onChange={handleChange} />
          <div className="flex items-center space-x-6 pt-2">
            <Radio name="gender" value="male" checked={formData.gender === 'male'} label="Male" onChange={handleChange} />
            <Radio name="gender" value="female" checked={formData.gender === 'female'} label="Female" onChange={handleChange} />
          </div>
        </div>
        <div className="space-y-6">
          <Input type="email" name="email" placeholder="Your Email *" required value={formData.email} onChange={handleChange} />
          <Input type="tel" name="phone" placeholder="Your Phone *" required value={formData.phone} onChange={handleChange} />
          <Select
            name="salaryRange"
            placeholder="Please select your Salary"
            required
            value={formData.salaryRange}
            onChange={handleChange}
            options={salaryOptions}
          />
          <Input type="text" name="expectedSalary" placeholder="Enter Expected Salary *" required value={formData.expectedSalary} onChange={handleChange} />
        </div>
      </div>
      <div className="flex justify-end pt-4">
        <Button type="submit">Register</Button>
      </div>
    </form>
  );
};
