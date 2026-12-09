import {
  useState,
  useRef,
  type FormEvent,
  type ChangeEvent,
  type ReactNode,
} from "react";

import {
  Upload,
  FileText,
  Image as ImageIcon,
  Mic,
  X,
  Paperclip,
  Trash2,
  Square,
  Loader2,
  CheckCircle2,
  MapPin,
  User,
  BriefcaseBusiness,
  ClipboardList,
  Headphones,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

interface LeadFormData {
  customerName: string;
  mobile: string;
  alternateMobile: string;
  email: string;
  whatsapp: string;
  businessName: string;
  category: string;
  service: string;
  serviceFiles: File[];
  voiceNote: File | null;
  budget: string;
  description: string;
  state: string;
  city: string;
  address: string;
  pincode: string;
  source: string;
  interest: string;
  closingDate: string;
  notes: string;
  consent: boolean;
}

// ==========================================
// INITIAL DATA
// ==========================================

const initialData: LeadFormData = {
  customerName: "",
  mobile: "",
  alternateMobile: "",
  email: "",
  whatsapp: "",
  businessName: "",
  category: "",
  service: "",
  serviceFiles: [],
  voiceNote: null,
  budget: "",
  description: "",
  state: "",
  city: "",
  address: "",
  pincode: "",
  source: "",
  interest: "Warm",
  closingDate: "",
  notes: "",
  consent: false,
};

// ==========================================
// CONSTANTS
// ==========================================

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_VOICE_SIZE = 20 * 1024 * 1024;
const MAX_FILES = 5;

const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

const ALLOWED_AUDIO_EXTENSIONS = [
  ".mp3",
  ".wav",
  ".m4a",
  ".aac",
  ".ogg",
  ".webm",
  ".3gp",
];

// ==========================================
// REUSABLE SECTION
// ==========================================

interface SectionProps {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}

function Section({
  number,
  title,
  description,
  icon,
  children,
}: SectionProps) {
  return (
    <section className="border-b border-gray-100 py-8 last:border-0">
      <div className="mb-7 flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          {icon}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-indigo-600">
              {number}
            </span>

            <h3 className="font-semibold text-gray-900">
              {title}
            </h3>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function LeadForm() {
  const [formData, setFormData] =
    useState<LeadFormData>(initialData);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  // ==========================================
  // INPUT HANDLER
  // ==========================================

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;

    const checked =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ==========================================
  // DOCUMENT UPLOAD
  // ==========================================

  const handleFileUpload = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    const validFiles: File[] = [];

    for (const file of files) {
      if (!ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
        setError(`${file.name}: Only PDF, JPG and PNG allowed.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name}: Maximum file size is 10 MB.`);
        continue;
      }

      validFiles.push(file);
    }

    setFormData((prev) => {
      const remaining = MAX_FILES - prev.serviceFiles.length;

      if (validFiles.length > remaining) {
        setError(`You can upload maximum ${MAX_FILES} documents.`);
      }

      return {
        ...prev,
        serviceFiles: [
          ...prev.serviceFiles,
          ...validFiles.slice(0, remaining),
        ],
      };
    });

    e.target.value = "";
  };

  // ==========================================
  // REMOVE DOCUMENT
  // ==========================================

  const removeFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      serviceFiles: prev.serviceFiles.filter(
        (_, i) => i !== index
      ),
    }));
  };

  // ==========================================
  // VOICE NOTE UPLOAD
  // ==========================================

  const handleVoiceUpload = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const extension = file.name
      .slice(file.name.lastIndexOf("."))
      .toLowerCase();

    const validAudio =
      file.type.startsWith("audio/") ||
      ALLOWED_AUDIO_EXTENSIONS.includes(extension);

    if (!validAudio) {
      setError("Please upload a valid audio file.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_VOICE_SIZE) {
      setError("Voice note must be smaller than 20 MB.");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      voiceNote: file,
    }));

    setError("");
    e.target.value = "";
  };

  // ==========================================
  // REMOVE VOICE NOTE
  // ==========================================

  const removeVoiceNote = () => {
    setFormData((prev) => ({
      ...prev,
      voiceNote: null,
    }));
  };

  // ==========================================
  // START VOICE RECORDING
  // ==========================================

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Microphone access is not supported.");
      }

      if (typeof MediaRecorder === "undefined") {
        throw new Error("Audio recording is not supported.");
      }

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
      ].find((type) => MediaRecorder.isTypeSupported(type));

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        const extension =
          audioBlob.type.includes("mp4") ? "m4a" : "webm";

        const audioFile = new File(
          [audioBlob],
          `widwork-voice-${Date.now()}.${extension}`,
          {
            type: audioBlob.type,
          }
        );

        if (audioFile.size > MAX_VOICE_SIZE) {
          setError("Recording exceeds the 20 MB limit.");
        } else {
          setFormData((prev) => ({
            ...prev,
            voiceNote: audioFile,
          }));

          setError("");
        }

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to access microphone."
      );
    }
  };

  // ==========================================
  // STOP RECORDING
  // ==========================================

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }

    setIsRecording(false);
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }

    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;

    setIsRecording(false);
    setFormData(initialData);
    setError("");
    setSuccess("");
  };

  // ==========================================
  // SUBMIT FORM
  // ==========================================

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("Please enter a valid Indian mobile number.");
      return;
    }

    if (!formData.consent) {
      setError("Please confirm the customer information.");
      return;
    }

    if (isRecording) {
      setError("Please stop the voice recording before submitting.");
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();

      // Text fields
      Object.entries(formData).forEach(([key, value]) => {
        if (
          key === "serviceFiles" ||
          key === "voiceNote"
        ) {
          return;
        }

        payload.append(key, String(value));
      });

      // Multiple documents
      formData.serviceFiles.forEach((file) => {
        payload.append("serviceFiles", file);
      });

      // Voice note
      if (formData.voiceNote) {
        payload.append("voiceNote", formData.voiceNote);
      }

      const API_URL = (
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000"
      ).replace(/\/$/, "");

      const response = await fetch(
        `${API_URL}/api/v1/leadpost`,
        {
          method: "POST",
          credentials: "include",
          body: payload,
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ||
            result?.error ||
            `Unable to submit lead (HTTP ${response.status}).`
        );
      }

      setSuccess(
        result?.message || "Lead submitted successfully!"
      );

      setFormData(initialData);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <div className="mb-8">
          <div className="mb-4 inline-flex rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-600">
            WIDWORK / LEADS
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Generate New Lead
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Submit a potential customer and track your commission.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
        >

          {/* SECTION 1: CUSTOMER INFORMATION */}

          <Section
            number="01"
            title="Customer Information"
            description="Enter the customer's basic contact details."
            icon={<User size={21} />}
          >
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>
                  Customer Full Name *
                </label>

                <input
                  required
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Mobile Number *
                </label>

                <input
                  required
                  type="tel"
                  maxLength={10}
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Alternate Number
                </label>

                <input
                  type="tel"
                  maxLength={10}
                  name="alternateMobile"
                  value={formData.alternateMobile}
                  onChange={handleChange}
                  placeholder="Alternate contact"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="customer@email.com"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  WhatsApp Number
                </label>

                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="WhatsApp contact number"
                  className={inputClass}
                />
              </div>

            </div>
          </Section>

          {/* SECTION 2: BUSINESS & REQUIREMENT */}

          <Section
            number="02"
            title="Business & Requirement"
            description="Provide customer requirements and supporting documents."
            icon={<BriefcaseBusiness size={21} />}
          >
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>
                  Business Name
                </label>

                <input
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="Company or business or department name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Lead Category *
                </label>

                <select
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select category</option>
                  <option value="Individual">Individual</option>
                  <option value="Business">Business</option>
                  <option value="Startup">Startup</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* SERVICE REQUIRED */}

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Service Required *
                </label>

                <textarea
                  required
                  rows={5}
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  placeholder={`Describe what the customer needs...

`}
                  className={inputClass}
                />

                <p className="mt-2 text-xs text-gray-400">
                  Write a detailed description of the customer's requirement.
                </p>
              </div>

              {/* DOCUMENT UPLOAD */}

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Supporting Documents
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
                  <div className="mb-3 rounded-xl bg-indigo-50 p-3 text-indigo-600">
                    <Upload size={25} />
                  </div>

                  <p className="text-sm font-semibold text-gray-700">
                    Click to upload documents
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    PDF, JPG, JPEG, PNG
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Maximum 5 files · 10 MB per file
                  </p>

                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {/* UPLOADED DOCUMENTS */}

                {formData.serviceFiles.length > 0 && (
                  <div className="mt-4 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Uploaded Files ({formData.serviceFiles.length}/5)
                    </p>

                    {formData.serviceFiles.map((file, index) => (
                      <div
                        key={`${file.name}-${index}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                            {file.type === "application/pdf" ? (
                              <FileText size={20} />
                            ) : (
                              <ImageIcon size={20} />
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-gray-700">
                              {file.name}
                            </p>

                            <p className="text-xs text-gray-400">
                              {(file.size / 1024).toFixed(1)} KB
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                          aria-label="Remove file"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* VOICE NOTES */}

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Voice Note
                </label>

                <div className="rounded-2xl border border-gray-200 p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                      <Headphones size={23} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        Customer Requirement Audio
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Record or upload an audio explanation.
                      </p>
                    </div>
                  </div>

                  {/* RECORDING BUTTON */}

                  <div className="mb-4">
                    {!isRecording ? (
                      <button
                        type="button"
                        onClick={startRecording}
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 disabled:opacity-50"
                      >
                        <Mic size={19} />
                        Record Voice Note
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopRecording}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
                      >
                        <Square size={17} />
                        Stop Recording
                        <span className="ml-1 h-2 w-2 animate-pulse rounded-full bg-red-500" />
                      </button>
                    )}
                  </div>

                  {/* AUDIO UPLOAD */}

                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50">
                    <Paperclip size={18} />
                    Upload Existing Audio

                    <input
                      type="file"
                      accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.webm,.3gp"
                      capture="user"
                      onChange={handleVoiceUpload}
                      className="hidden"
                    />
                  </label>

                  <p className="mt-3 text-center text-xs text-gray-400">
                    MP3, WAV, M4A, AAC, OGG, WebM · Maximum 20 MB
                  </p>

                  {/* VOICE PREVIEW */}

                  {formData.voiceNote && (
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-green-100 bg-green-50 p-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <Mic
                          size={19}
                          className="shrink-0 text-green-600"
                        />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-green-700">
                            {formData.voiceNote.name}
                          </p>

                          <p className="text-xs text-green-600">
                            {(formData.voiceNote.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={removeVoiceNote}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-100"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* BUDGET */}

              <div>
                <label className={labelClass}>
                  Estimated Budget
                </label>

                <input
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="e.g. ₹50,000"
                  className={inputClass}
                />
              </div>

              {/* DESCRIPTION */}

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Additional Requirement Details
                </label>

                <textarea
                  rows={3}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Any additional information..."
                  className={inputClass}
                />
              </div>

            </div>
          </Section>

          {/* SECTION 3: LOCATION */}

          <Section
            number="03"
            title="Location Details"
            description="Where is the customer located?"
            icon={<MapPin size={21} />}
          >
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>
                  State *
                </label>

                <input
                  required
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  City *
                </label>

                <input
                  required
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Full Address
                </label>

                <textarea
                  rows={2}
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Customer address"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  PIN Code
                </label>

                <input
                  maxLength={6}
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  className={inputClass}
                />
              </div>

            </div>
          </Section>

          {/* SECTION 4: ADDITIONAL INFORMATION */}

          <Section
            number="04"
            title="Additional Information"
            description="Help us understand the lead quality."
            icon={<ClipboardList size={21} />}
          >
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>
                  Lead Source *
                </label>

                <select
                  required
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select source</option>
                  <option value="Personal Reference">
                    Personal Reference
                  </option>
                  <option value="Social Media">
                    Social Media
                  </option>
                  <option value="Cold Calling">
                    Cold Calling
                  </option>
                  <option value="Website">Website</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Interest Level *
                </label>

                <select
                  required
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Hot">Hot</option>
                  <option value="Warm">Warm</option>
                  <option value="Cold">Cold</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Expected Closing Date
                </label>

                <input
                  type="date"
                  name="closingDate"
                  value={formData.closingDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Additional Notes
                </label>

                <input
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any additional information"
                  className={inputClass}
                />
              </div>

            </div>
          </Section>

          {/* CONFIRMATION */}

          <div className="py-7">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="mt-1 h-4 w-4 accent-indigo-600"
              />

              <span className="text-sm leading-6 text-gray-600">
                I confirm that the information provided is accurate
                and I have permission to share the customer's
                contact details and documents.
              </span>
            </label>
          </div>

          {/* SUCCESS / ERROR */}

          {success && (
            <div className="mb-5 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
              <CheckCircle2 size={20} />
              {success}
            </div>
          )}

          {error && (
            <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
              <span>{error}</span>

              <button
                type="button"
                onClick={() => setError("")}
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* SUBMIT */}

          <div className="flex flex-col-reverse justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">

            <button
              type="button"
              onClick={resetForm}
              disabled={loading}
              className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Reset Form
            </button>

            <button
              type="submit"
              disabled={loading || isRecording}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Lead
                  <Upload size={18} />
                </>
              )}
            </button>

          </div>

        </form>

        {/* FOOTER */}

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 Widwork. All rights reserved.
        </p>

      </div>
    </div>
  );
}