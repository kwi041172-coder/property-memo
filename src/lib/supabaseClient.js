import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Supabase 환경변수가 없습니다. .env 파일(배포 시에는 호스팅 설정)을 확인하세요.',
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)