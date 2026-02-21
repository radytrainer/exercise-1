import { Fragment, ReactNode } from 'react';
import { RegistrationData } from './RegistrationForm';
import { Button } from './UI';
import { User, Mail, Phone, DollarSign, ShieldCheck } from 'lucide-react';

interface RegistrationSummaryProps {
  data: RegistrationData;
  onReset: () => void;
}

interface SummaryItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export const RegistrationSummary = ({ data, onReset }: RegistrationSummaryProps) => {
  const summaryItems: SummaryItemProps[] = [
    { icon: <User className="w-5 h-5" />, label: 'Full Name', value: `${data.firstName} ${data.lastName}` },
    { icon: <Mail className="w-5 h-5" />, label: 'Email Address', value: data.email },
    { icon: <Phone className="w-5 h-5" />, label: 'Phone Number', value: data.phone },
    { icon: <DollarSign className="w-5 h-5" />, label: 'Salary Range', value: data.salaryRange },
    { icon: <DollarSign className="w-5 h-5" />, label: 'Expected Salary', value: data.expectedSalary },
    { icon: <User className="w-5 h-5" />, label: 'Gender', value: data.gender },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Registration Details</h2>
        <ShieldCheck className="w-8 h-8 text-emerald-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {summaryItems.map((item) => (
          <Fragment key={item.label}>
            <SummaryItem icon={item.icon} label={item.label} value={item.value} />
          </Fragment>
        ))}
      </div>

      <div className="flex justify-center pt-6">
        <Button onClick={onReset} className="bg-slate-600 hover:bg-slate-700">
          Back to Form
        </Button>
      </div>
    </div>
  );
};

const SummaryItem = ({ icon, label, value }: SummaryItemProps) => (
  <div className="flex items-start space-x-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
    <div className="mt-1 text-primary">{icon}</div>
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{label}</p>
      <p className="text-lg font-medium text-slate-700 dark:text-slate-200">{value}</p>
    </div>
  </div>
);
