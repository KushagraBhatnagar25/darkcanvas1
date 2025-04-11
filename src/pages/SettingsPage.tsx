
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Simple type definition for a setting
interface Setting {
  name: string;
  value: string;
}

const SettingsPage = () => {
  const [smtpSettings, setSmtpSettings] = useState({
    smtp_host: "",
    smtp_port: "",
    smtp_user: "",
    smtp_password: "",
    email_from: "",
    email_reply_to: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        // Cast the entire supabase object to any to bypass type checking
        const supabaseAny = supabase as any;
        
        const { data, error } = await supabaseAny.from("settings").select("*");

        if (error) throw error;

        if (data) {
          // Cast data to Setting array to make TypeScript happy
          const settingsArray = data as Setting[];
          const settingsObj = settingsArray.reduce((acc: Record<string, string>, item: Setting) => {
            acc[item.name] = item.value;
            return acc;
          }, {});

          setSmtpSettings({
            smtp_host: settingsObj.smtp_host || "",
            smtp_port: settingsObj.smtp_port || "587",
            smtp_user: settingsObj.smtp_user || "",
            smtp_password: settingsObj.smtp_password || "",
            email_from: settingsObj.email_from || "hello@napps.in",
            email_reply_to: settingsObj.email_reply_to || "support@napps.in",
          });
        }
      } catch (err: any) {
        console.error("Error fetching settings:", err);
        setError("Failed to load settings");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSmtpSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      // Cast the entire supabase object to any to bypass type checking
      const supabaseAny = supabase as any;
      
      // Update each setting in the database
      const updatePromises = Object.entries(smtpSettings).map(([name, value]) => {
        return supabaseAny
          .from("settings")
          .update({ value, updated_at: new Date().toISOString() })
          .eq("name", name);
      });

      const results = await Promise.all(updatePromises);
      
      // Check if any updates failed
      const hasError = results.some((result) => result.error);
      
      if (hasError) {
        throw new Error("Failed to update some settings");
      }

      toast.success("Settings saved successfully");
    } catch (err: any) {
      console.error("Error saving settings:", err);
      setError(err.message || "Failed to save settings");
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Settings | Napps.in Admin</title>
        <meta name="description" content="Configure system settings for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-olive mb-2">Settings</h1>
          <p className="text-olive-light">Configure system settings for your website.</p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Email Settings (SMTP)</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-olive-light">Loading settings...</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-olive-light" htmlFor="smtp_host">
                      SMTP Host
                    </label>
                    <Input
                      id="smtp_host"
                      name="smtp_host"
                      placeholder="smtp.example.com"
                      value={smtpSettings.smtp_host}
                      onChange={handleInputChange}
                      className="bg-dark-200 border-olive/20 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-olive-light" htmlFor="smtp_port">
                      SMTP Port
                    </label>
                    <Input
                      id="smtp_port"
                      name="smtp_port"
                      placeholder="587"
                      value={smtpSettings.smtp_port}
                      onChange={handleInputChange}
                      className="bg-dark-200 border-olive/20 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-olive-light" htmlFor="smtp_user">
                      SMTP Username
                    </label>
                    <Input
                      id="smtp_user"
                      name="smtp_user"
                      placeholder="username"
                      value={smtpSettings.smtp_user}
                      onChange={handleInputChange}
                      className="bg-dark-200 border-olive/20 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-olive-light" htmlFor="smtp_password">
                      SMTP Password
                    </label>
                    <Input
                      id="smtp_password"
                      name="smtp_password"
                      type="password"
                      placeholder="••••••••"
                      value={smtpSettings.smtp_password}
                      onChange={handleInputChange}
                      className="bg-dark-200 border-olive/20 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-olive-light" htmlFor="email_from">
                      From Email
                    </label>
                    <Input
                      id="email_from"
                      name="email_from"
                      placeholder="hello@napps.in"
                      value={smtpSettings.email_from}
                      onChange={handleInputChange}
                      className="bg-dark-200 border-olive/20 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-olive-light" htmlFor="email_reply_to">
                      Reply-To Email
                    </label>
                    <Input
                      id="email_reply_to"
                      name="email_reply_to"
                      placeholder="support@napps.in"
                      value={smtpSettings.email_reply_to}
                      onChange={handleInputChange}
                      className="bg-dark-200 border-olive/20 text-white"
                    />
                  </div>
                </div>

                <div>
                  <Button
                    type="submit"
                    className="bg-olive hover:bg-olive-dark text-dark"
                    disabled={saving}
                  >
                    <Save size={18} className="mr-2" />
                    {saving ? "Saving..." : "Save Settings"}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SettingsPage;
