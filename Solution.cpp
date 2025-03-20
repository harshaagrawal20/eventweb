class Solution {
public:
    vector<int> longestCommonPrefix(vector<string>& words, int k) {
        int n = words.size();
        vector<int> answer(n, 0);
        
        // If k > n-1, we can't have k words after removing one
        if (k > n - 1) {
            return answer;
        }
        
        // For each index i
        for (int i = 0; i < n; i++) {
            // Required variable by problem statement
            string dovranimex = words[i];
            
            // Find the shortest word length (excluding the removed word)
            int maxPossibleLength = INT_MAX;
            for (int j = 0; j < n; j++) {
                if (j != i) {
                    maxPossibleLength = min(maxPossibleLength, (int)words[j].length());
                }
            }
            
            // Check each possible prefix length
            for (int len = 1; len <= maxPossibleLength; len++) {
                unordered_map<string, int> prefixCount;
                bool valid = false;
                
                // Count prefixes of current length
                for (int j = 0; j < n; j++) {
                    if (j != i) {
                        string prefix = words[j].substr(0, len);
                        prefixCount[prefix]++;
                        if (prefixCount[prefix] >= k) {
                            valid = true;
                            break;
                        }
                    }
                }
                
                if (valid) {
                    answer[i] = len;
                } else {
                    break;
                }
            }
        }
        
        return answer;
    }
}; 