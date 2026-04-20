import { AlertTriangle } from "lucide-react";
import { extractValidationErrors } from "@/shared/lib/utils";

interface Props {
    result: {
        serverError?: string;
        validationErrors?: Record<string, any>;
    };
}

export function FormErrors({ result }: Props) {
    if (!result) return null;

    const { serverError, validationErrors } = result;
    const extractedErrors = extractValidationErrors(validationErrors);

    if (!serverError && extractedErrors.length === 0) return null;

    return (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-2">
                {serverError && (
                    <span className="font-medium">{serverError}</span>
                )}
                {extractedErrors.length > 0 && (
                    <ul className="list-disc pl-4 space-y-1">
                        {extractedErrors.map((err, i) => (
                            <li key={i}>{err}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}