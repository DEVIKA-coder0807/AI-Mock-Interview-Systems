import { FileUp, Loader2 } from 'lucide-react';
import { useRef, useState } from 'react';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';

const ResumeUpload = ({ onUpload, isUploading }) => {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (file) {
      onUpload({ file, targetRole });
    }
  };

  return (
    <Card>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resume analyzer</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-100">Upload a resume</h2>
        </div>

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center transition hover:border-brand-400 hover:bg-slate-900"
        >
          <FileUp className="h-9 w-9 text-brand-400" />
          <div>
            <p className="font-semibold text-slate-100">{file ? file.name : 'Choose PDF or DOCX file'}</p>
            <p className="mt-1 text-sm text-slate-400">Maximum file size: 5 MB</p>
          </div>
        </button>

        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          onChange={(event) => setFile(event.target.files?.[0] || null)}
        />

        <Input
          label="Target role"
          value={targetRole}
          onChange={(event) => setTargetRole(event.target.value)}
          placeholder="Frontend Engineer, Data Analyst..."
        />

        <Button type="submit" disabled={!file || isUploading} className="w-full">
          {isUploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing
            </>
          ) : (
            'Analyze resume'
          )}
        </Button>
      </form>
    </Card>
  );
};

export default ResumeUpload;
