import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Initialize Supabase client with environment variables
const supabaseClient = createClient(
  "https://qbluoqlhfqglztoyzqnz.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFibHVvcWxoZnFnbHp0b3l6cW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ0MDMwMTUsImV4cCI6MjA1OTk3OTAxNX0.88Y9AgaW-yswBneUdIZTYmvFHnDV5mAbt_CANGMNoZg"
);

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, subject, message } = await req.json();

    // Validate form data
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Store contact submission in database
    const { error: submissionError } = await supabaseClient
      .from("contact_submissions")
      .insert({
        name,
        email,
        subject: subject || "Contact Form Submission",
        message,
        is_read: false,
      });

    if (submissionError) {
      console.error("Error storing submission:", submissionError);
      return new Response(
        JSON.stringify({ error: "Failed to store contact submission" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get SMTP settings
    const { data: settingsData } = await supabaseClient
      .from("settings")
      .select("*");

    if (!settingsData) {
      console.log("No settings found, but submission was stored");
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: "Contact submission stored successfully, but email notification could not be sent"
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Convert settings array to object
    const settings = settingsData.reduce((acc: any, item: any) => {
      acc[item.name] = item.value;
      return acc;
    }, {});

    const emailContent = `
      <h1>New Contact Form Submission</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject || "Contact Form Submission"}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `;

    // In a real implementation, you would send an email with the settings
    // For now, just log the email content
    console.log("Email settings:", {
      host: settings.smtp_host,
      port: settings.smtp_port,
      user: settings.smtp_user,
      from: settings.email_from,
      replyTo: settings.email_reply_to
    });
    console.log("Email content:", emailContent);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Contact form submitted successfully" 
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
