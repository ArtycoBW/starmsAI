import { Check } from "lucide-react";

interface Props {
  password: string;
}

export function PasswordRequirements({ password }: Props) {
  const checks = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "Lower case letters (a-z)", valid: /[a-z]/.test(password) },
    { label: "Upper case letters (A-Z)", valid: /[A-Z]/.test(password) },
    { label: "Numbers (0-9)", valid: /\d/.test(password) },
  ];

  return (
    <div className="mt-3 p-3 border rounded-md bg-neutral-50 text-left">
      <p className="text-sm font-medium mb-2">Your password must contain:</p>
      <ul className="flex flex-col gap-1">
        {checks.map((c) => (
          <li
            key={c.label}
            className={`flex items-center gap-2 text-sm ${
              c.valid ? "text-green-600" : "text-neutral-500"
            }`}
          >
            <Check size={14} />
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
