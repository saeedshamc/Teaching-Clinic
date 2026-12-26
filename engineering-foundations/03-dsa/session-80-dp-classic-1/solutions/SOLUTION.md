# راه‌حل‌ها — جلسهٔ ۸۰

۱. trace: dp=[1,1,2,2,3] → max=3 (1,2,5 یا 1,3,8...).
۲. Kadane: [-2] → [1] → [-2,1] → ... max=6.
۳. LCS('AGGTAB','GXTXAYB')=4 (GTAB).
۴. edit_distance('horse','ros')=3.
۵. LPS: dp[i][j]=LPS برای s[i:j+1] — اگر s[i]==s[j] → dp[i+1][j-1]+2.
۶. regex: dp[i][j]= آیا s[:i] با p[:j] match — classic DP.
