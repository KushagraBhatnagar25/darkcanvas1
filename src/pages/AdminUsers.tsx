
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AlertCircle, Plus, Trash2, Mail } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Create an edge function for sending invite emails
<lov-write file_path="supabase/functions/admin-invite/index.ts">
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") as string,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") as string
    );

    const { email, currentUserEmail } = await req.json();

    if (!email) {
      return new Response(
        JSON.stringify({ error: "Email is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Generate a random temporary password
    const tempPassword = Math.random().toString(36).substring(2, 10);

    // Create the user with the temporary password
    const { data: userData, error: userError } = await supabaseClient.auth.admin.createUser({
      email,
      password: tempPassword,
      email_confirm: true, // Auto-confirm email
    });

    if (userError) {
      console.error("Error creating user:", userError);
      return new Response(
        JSON.stringify({ error: userError.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Prepare email content
    const emailContent = `
      <h1>You've been invited to the Napps.in admin dashboard</h1>
      <p>You have been invited by ${currentUserEmail} to join the Napps.in admin dashboard.</p>
      <p>Use the following credentials to log in:</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Temporary Password:</strong> ${tempPassword}</p>
      <p>Please change your password immediately after logging in for the first time.</p>
      <p><a href="${Deno.env.get("SITE_URL")}/auth">Login to Admin Dashboard</a></p>
    `;

    // For now, we'll just log the email content as we haven't set up a proper email service
    console.log("Email content:", emailContent);

    // In a real implementation, you would send an email with the credentials
    // This is a placeholder for email sending logic
    // You would integrate with an email service like SendGrid, AWS SES, etc.

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Admin user created successfully", 
        user: userData.user,
        // In a real implementation, we would not return the password in the response
        // This is just for demonstration purposes
        tempPassword 
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  } catch (error) {
    console.error("Admin invite error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});
