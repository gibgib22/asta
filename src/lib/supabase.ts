import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://grdjzrhqvmiehtdnntmw.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImMyNTdkM2E5LTk3MmQtNDVhZS04MTdjLWE2OTVkMzA0MjljMyJ9.eyJwcm9qZWN0SWQiOiJncmRqenJocXZtaWVodGRubnRtdyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzgwNTYwNzM1LCJleHAiOjIwOTU5MjA3MzUsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.OUdJaUI5DOg_hhjg3IWXj_e_U8WWuh86Z174uyQu70I';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };