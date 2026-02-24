import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Globe, Gamepad2 } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

type Stage = 1 | 2 | 3 | 4;
type Language = "en" | "ar";
type Role = "staff" | "developer";

interface FormData {
  discordUsername: string;
  minecraftUsername: string;
  age: string;
  role: Role;
  yearsOfExperience: string;
  currentPosition: string;
  technicalSkills: string;
  softSkills: string;
  dailyAvailability: string;
  
  // Staff questions
  staffQuestion1: string;
  staffQuestion2: string;
  staffQuestion3: string;
  staffQuestion4: string;
  
  // Dev questions
  devQuestion1: string;
  devQuestion2: string;
  devQuestion3: string;
  devQuestion4: string;
  
  // Personality questions
  personalityQuestion1: string;
  personalityQuestion2: string;
  
  portfolioUrl?: string;
  githubUrl?: string;
}

const QUESTIONS = {
  en: {
    staff: [
      "How would you handle a toxic player causing trouble in the server?",
      "Two players are arguing aggressively. What action would you take?",
      "You notice a player using cheats. How would you handle it?",
      "How would you guide new players who are confused about server rules?"
    ],
    dev: [
      "Describe how you would solve a plugin causing server lag.",
      "Write a pseudo-code solution to prevent players from placing blocks in a protected area.",
      "What experience do you have with Minecraft plugin development?",
      "Provide a link to your GitHub or previous Minecraft projects."
    ],
    personality: [
      "How do you handle working in a team with conflicting opinions?",
      "Describe a situation where you led a group or helped resolve a problem."
    ]
  },
  ar: {
    staff: [
      "كيف ستتعامل مع لاعب سام يسبب مشاكل في السيرفر؟",
      "هناك لاعبان يتجادلان بشكل حاد، ما الإجراء الذي ستتخذه؟",
      "لاحظت أن لاعب يستخدم الغش، كيف ستتعامل مع الموقف؟",
      "كيف سترشد اللاعبين الجدد الذين لا يعرفون قوانين السيرفر؟"
    ],
    dev: [
      "صف كيف ستقوم بحل مشكلة بلجن يسبب بطء في السيرفر.",
      "اكتب حلًا شبه كود لمنع اللاعبين من وضع كتل في منطقة محمية.",
      "ما خبرتك في تطوير بلاجن ماين كرافت؟",
      "أرسل رابط لمشاريعك السابقة أو GitHub الخاص بك."
    ],
    personality: [
      "كيف تتعامل مع العمل ضمن فريق لديه آراء متضاربة؟",
      "صف موقفًا قدت فيه مجموعة أو ساعدت في حل مشكلة."
    ]
  }
};

export default function Apply() {
  const [currentStage, setCurrentStage] = useState<Stage>(1);
  const [language, setLanguage] = useState<Language>("en");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    discordUsername: "",
    minecraftUsername: "",
    age: "",
    role: "staff",
    yearsOfExperience: "",
    currentPosition: "",
    technicalSkills: "",
    softSkills: "",
    dailyAvailability: "",
    staffQuestion1: "",
    staffQuestion2: "",
    staffQuestion3: "",
    staffQuestion4: "",
    devQuestion1: "",
    devQuestion2: "",
    devQuestion3: "",
    devQuestion4: "",
    personalityQuestion1: "",
    personalityQuestion2: "",
    portfolioUrl: "",
    githubUrl: "",
  });

  const submitMutation = trpc.applications.submit.useMutation();

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateStage = (): boolean => {
    if (currentStage === 1) {
      if (!formData.discordUsername.trim()) {
        toast.error(language === "en" ? "Discord username is required" : "اسم ديسكورد مطلوب");
        return false;
      }
      if (!formData.minecraftUsername.trim()) {
        toast.error(language === "en" ? "Minecraft username is required" : "اسم ماين كرافت مطلوب");
        return false;
      }
      if (!formData.age.trim()) {
        toast.error(language === "en" ? "Age is required" : "العمر مطلوب");
        return false;
      }
      if (!formData.role) {
        toast.error(language === "en" ? "Please select a role" : "يرجى اختيار دور");
        return false;
      }
    } else if (currentStage === 2) {
      if (!formData.yearsOfExperience.trim()) {
        toast.error(language === "en" ? "Experience is required" : "الخبرة مطلوبة");
        return false;
      }
      if (!formData.dailyAvailability.trim()) {
        toast.error(language === "en" ? "Daily availability is required" : "التوفر اليومي مطلوب");
        return false;
      }
    } else if (currentStage === 3) {
      if (formData.role === "staff") {
        if (!formData.staffQuestion1.trim() || !formData.staffQuestion2.trim() || 
            !formData.staffQuestion3.trim() || !formData.staffQuestion4.trim()) {
          toast.error(language === "en" ? "All staff questions are required" : "جميع أسئلة الموظفين مطلوبة");
          return false;
        }
      } else if (formData.role === "developer") {
        if (!formData.devQuestion1.trim() || !formData.devQuestion2.trim() || 
            !formData.devQuestion3.trim() || !formData.devQuestion4.trim()) {
          toast.error(language === "en" ? "All developer questions are required" : "جميع أسئلة المطورين مطلوبة");
          return false;
        }
      }
      if (!formData.personalityQuestion1.trim() || !formData.personalityQuestion2.trim()) {
        toast.error(language === "en" ? "All personality questions are required" : "جميع أسئلة الشخصية مطلوبة");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStage()) {
      if (currentStage < 4) {
        setCurrentStage((prev) => (prev + 1) as Stage);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const handlePrevious = () => {
    if (currentStage > 1) {
      setCurrentStage((prev) => (prev - 1) as Stage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    if (!validateStage()) return;

    setIsSubmitting(true);
    try {
      await submitMutation.mutateAsync({
        discordUsername: formData.discordUsername,
        minecraftUsername: formData.minecraftUsername,
        age: formData.age ? parseInt(formData.age) : 0,
        role: formData.role as Role,
        yearsOfExperience: formData.yearsOfExperience ? parseInt(formData.yearsOfExperience) : 0,
        currentPosition: formData.currentPosition,
        technicalSkills: formData.technicalSkills,
        softSkills: formData.softSkills,
        dailyAvailability: formData.dailyAvailability ? parseInt(formData.dailyAvailability) : 0,
        staffQuestion1: formData.staffQuestion1,
        staffQuestion2: formData.staffQuestion2,
        staffQuestion3: formData.staffQuestion3,
        staffQuestion4: formData.staffQuestion4,
        devQuestion1: formData.devQuestion1,
        devQuestion2: formData.devQuestion2,
        devQuestion3: formData.devQuestion3,
        devQuestion4: formData.devQuestion4,
        personalityQuestion1: formData.personalityQuestion1,
        personalityQuestion2: formData.personalityQuestion2,
        portfolioUrl: formData.portfolioUrl,
        githubUrl: formData.githubUrl,
      });

      setSubmitted(true);
      toast.success(language === "en" ? "Application submitted successfully!" : "تم تقديم الطلب بنجاح!");
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (error) {
      toast.error(language === "en" ? "Failed to submit application" : "فشل تقديم الطلب");
      console.error("Error submitting application:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-card/50 flex items-center justify-center p-4">
        <Card className="p-12 text-center space-y-6 neon-border max-w-md animate-in fade-in scale-in duration-500">
          <CheckCircle2 className="h-16 w-16 text-accent mx-auto animate-pulse" />
          <h1 className="text-3xl font-bold gradient-text">
            {language === "en" ? "Application Submitted!" : "تم تقديم الطلب!"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en"
              ? "Thank you for applying. Our AI will evaluate your responses and you'll hear from us soon!"
              : "شكراً لتقديمك. سيقوم نظامنا بتقييم إجاباتك وسنتواصل معك قريباً!"}
          </p>
          <Loader2 className="h-6 w-6 animate-spin mx-auto text-accent" />
        </Card>
      </div>
    );
  }

  const progressPercentage = (currentStage / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card/50 py-12">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-in fade-in slide-in-from-top duration-500">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 hover:bg-accent/20">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-accent" />
            <h1 className="text-2xl font-bold gradient-text">CoreStaff Application</h1>
          </div>
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="px-4 py-2 border border-border/50 rounded-lg hover:bg-card/50 transition-all duration-300 flex items-center gap-2"
          >
            <Globe className="h-4 w-4" />
            {language === "en" ? "العربية" : "English"}
          </button>
        </div>

        {/* Progress Bar */}
        <Card className="p-4 mb-8 neon-border animate-in fade-in slide-in-from-bottom duration-500 delay-100">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">
                {language === "en" ? "Stage" : "المرحلة"} {currentStage} / 4
              </span>
              <span className="text-muted-foreground">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </Card>

        {/* Stage 1: Basic Info */}
        {currentStage === 1 && (
          <Card className="p-8 space-y-6 neon-border animate-in fade-in slide-in-from-bottom duration-500 delay-200">
            <h2 className="text-2xl font-bold gradient-text">
              {language === "en" ? "Discord & Minecraft Identity" : "هويتك على ديسكورد وماين كرافت"}
            </h2>

            <div className="space-y-4">
              <div>
                <Label>{language === "en" ? "Discord Username" : "اسم ديسكورد"}</Label>
                <Input
                  placeholder={language === "en" ? "e.g., Ahmed#1234" : "مثال: Ahmed#1234"}
                  value={formData.discordUsername}
                  onChange={(e) => handleInputChange("discordUsername", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Minecraft Username" : "اسم ماين كرافت"}</Label>
                <Input
                  placeholder={language === "en" ? "Your Minecraft username" : "اسم ماين كرافت الخاص بك"}
                  value={formData.minecraftUsername}
                  onChange={(e) => handleInputChange("minecraftUsername", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Age" : "العمر"}</Label>
                <Input
                  type="number"
                  placeholder={language === "en" ? "Your age" : "عمرك"}
                  value={formData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Role" : "الدور"}</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                  <SelectTrigger className="mt-2 border-border/50">
                    <SelectValue placeholder={language === "en" ? "Select a role" : "اختر دور"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="staff">{language === "en" ? "Staff" : "موظف"}</SelectItem>
                    <SelectItem value="developer">{language === "en" ? "Developer" : "مطور"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        )}

        {/* Stage 2: Experience */}
        {currentStage === 2 && (
          <Card className="p-8 space-y-6 neon-border animate-in fade-in slide-in-from-bottom duration-500 delay-200">
            <h2 className="text-2xl font-bold gradient-text">
              {language === "en" ? "Experience & Skills" : "الخبرة والمهارات"}
            </h2>

            <div className="space-y-4">
              <div>
                <Label>{language === "en" ? "Years of Experience" : "سنوات الخبرة"}</Label>
                <Input
                  type="number"
                  placeholder={language === "en" ? "e.g., 2" : "مثال: 2"}
                  value={formData.yearsOfExperience}
                  onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Current Position" : "الوظيفة الحالية"}</Label>
                <Input
                  placeholder={language === "en" ? "Your current role" : "دورك الحالي"}
                  value={formData.currentPosition}
                  onChange={(e) => handleInputChange("currentPosition", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Technical Skills" : "المهارات التقنية"}</Label>
                <Textarea
                  placeholder={language === "en" ? "List your technical skills" : "اذكر مهاراتك التقنية"}
                  value={formData.technicalSkills}
                  onChange={(e) => handleInputChange("technicalSkills", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent min-h-24"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Soft Skills" : "المهارات الناعمة"}</Label>
                <Textarea
                  placeholder={language === "en" ? "List your soft skills" : "اذكر مهاراتك الناعمة"}
                  value={formData.softSkills}
                  onChange={(e) => handleInputChange("softSkills", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent min-h-24"
                />
              </div>

              <div>
                <Label>{language === "en" ? "Daily Availability (hours)" : "التوفر اليومي (ساعات)"}</Label>
                <Input
                  type="number"
                  placeholder={language === "en" ? "e.g., 4" : "مثال: 4"}
                  value={formData.dailyAvailability}
                  onChange={(e) => handleInputChange("dailyAvailability", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>
            </div>
          </Card>
        )}

        {/* Stage 3: Assessment Questions */}
        {currentStage === 3 && (
          <Card className="p-8 space-y-6 neon-border animate-in fade-in slide-in-from-bottom duration-500 delay-200">
            <h2 className="text-2xl font-bold gradient-text">
              {language === "en" ? "Assessment Questions" : "أسئلة التقييم"}
            </h2>

            <div className="space-y-6">
              {formData.role === "staff" && (
                <>
                  {QUESTIONS[language].staff.map((question, index) => (
                    <div key={index}>
                      <Label className="text-base font-semibold mb-2 block">
                        {index + 1}. {question}
                      </Label>
                      <Textarea
                        placeholder={language === "en" ? "Your answer..." : "إجابتك..."}
                        value={formData[`staffQuestion${index + 1}` as keyof FormData] as string}
                        onChange={(e) => handleInputChange(`staffQuestion${index + 1}` as keyof FormData, e.target.value)}
                        className="border-border/50 focus:border-accent min-h-24"
                      />
                    </div>
                  ))}
                </>
              )}

              {formData.role === "developer" && (
                <>
                  {QUESTIONS[language].dev.map((question, index) => (
                    <div key={index}>
                      <Label className="text-base font-semibold mb-2 block">
                        {index + 1}. {question}
                      </Label>
                      <Textarea
                        placeholder={language === "en" ? "Your answer..." : "إجابتك..."}
                        value={formData[`devQuestion${index + 1}` as keyof FormData] as string}
                        onChange={(e) => handleInputChange(`devQuestion${index + 1}` as keyof FormData, e.target.value)}
                        className="border-border/50 focus:border-accent min-h-24"
                      />
                    </div>
                  ))}
                </>
              )}

              {QUESTIONS[language].personality.map((question, index) => (
                <div key={`personality-${index}`}>
                  <Label className="text-base font-semibold mb-2 block">
                    {(formData.role === "staff" ? 5 : 5) + index}. {question}
                  </Label>
                  <Textarea
                    placeholder={language === "en" ? "Your answer..." : "إجابتك..."}
                    value={formData[`personalityQuestion${index + 1}` as keyof FormData] as string}
                    onChange={(e) => handleInputChange(`personalityQuestion${index + 1}` as keyof FormData, e.target.value)}
                    className="border-border/50 focus:border-accent min-h-24"
                  />
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Stage 4: Links */}
        {currentStage === 4 && (
          <Card className="p-8 space-y-6 neon-border animate-in fade-in slide-in-from-bottom duration-500 delay-200">
            <h2 className="text-2xl font-bold gradient-text">
              {language === "en" ? "Portfolio & Links" : "المحفظة والروابط"}
            </h2>

            <div className="space-y-4">
              {formData.role === "developer" && (
                <div>
                  <Label>{language === "en" ? "GitHub Profile" : "ملف GitHub"}</Label>
                  <Input
                    placeholder={language === "en" ? "https://github.com/yourname" : "https://github.com/yourname"}
                    value={formData.githubUrl}
                    onChange={(e) => handleInputChange("githubUrl", e.target.value)}
                    className="mt-2 border-border/50 focus:border-accent"
                  />
                </div>
              )}

              <div>
                <Label>{language === "en" ? "Portfolio URL (Optional)" : "رابط المحفظة (اختياري)"}</Label>
                <Input
                  placeholder={language === "en" ? "https://yourportfolio.com" : "https://yourportfolio.com"}
                  value={formData.portfolioUrl}
                  onChange={(e) => handleInputChange("portfolioUrl", e.target.value)}
                  className="mt-2 border-border/50 focus:border-accent"
                />
              </div>

              <div className="bg-card/50 border border-border/50 rounded-lg p-4 text-sm text-muted-foreground">
                <p>
                  {language === "en"
                    ? "✓ Review your information before submitting"
                    : "✓ تحقق من معلوماتك قبل التقديم"}
                </p>
                <p>
                  {language === "en"
                    ? "✓ Our AI will evaluate your responses"
                    : "✓ سيقوم نظامنا بتقييم إجاباتك"}
                </p>
                <p>
                  {language === "en"
                    ? "✓ You'll receive feedback within 48 hours"
                    : "✓ ستتلقى ملاحظات خلال 48 ساعة"}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8 animate-in fade-in slide-in-from-bottom duration-500 delay-300">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStage === 1}
            className="gap-2 hover:bg-card/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === "en" ? "Previous" : "السابق"}
          </Button>

          {currentStage < 4 ? (
            <Button
              onClick={handleNext}
              className="flex-1 gap-2 bg-accent hover:bg-accent/90 neon-glow transform hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {language === "en" ? "Next" : "التالي"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 gap-2 bg-accent hover:bg-accent/90 neon-glow transform hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {language === "en" ? "Submitting..." : "جاري التقديم..."}
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  {language === "en" ? "Submit Application" : "تقديم الطلب"}
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
