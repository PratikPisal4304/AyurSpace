# Dosha Quiz Retake - Testing Guide

## Changes Made

### 1. **Enhanced Reset Detection** (`app/dosha-quiz.tsx`)

- Added comprehensive logging to track reset flow
- Clears ALL stored data (profile, answers, retake flag)
- More robust state reset with error handling

### 2. **Improved Navigation** (`app/dosha-profile.tsx`)

- Changed from `router.push()` to `router.replace()`
- This forces a complete screen remount instead of navigation stack push
- Both "Retake" button and "Start Quiz" button updated

### 3. **Debug Logging**

All actions now log to Metro console for debugging

## How to Test

### **Test 1: Retake from Profile Screen**

1. **Navigate to Dosha Profile**

   - Open the app
   - Go to Profile tab or wherever you access the dosha profile

2. **Click Retake Button**

   - Look for the refresh icon (↻) in the top-right corner
   - Click it

3. **Expected Behavior**:
   ✅ Should navigate to dosha-quiz screen
   ✅ Should show Question 1 (not completion screen)
   ✅ Previous answers should be cleared
   ✅ Progress bar should be at 0%

4. **Check Console Logs**:
   ```
   Retake button pressed - setting flags
   Navigating to quiz with retake flag
   useFocusEffect triggered - params.retake: true
   URL param detected - RESETTING QUIZ
   Quiz reset complete
   ```

### **Test 2: Start Quiz from Empty State**

1. **Clear all data** (optional - to test fresh state):

   ```bash
   # In Metro console, reload and clear cache
   r  # Reload
   shift+r  # Clear cache and reload
   ```

2. **Navigate to Dosha Profile**

   - Should show "No Prakriti Profile" screen

3. **Click "Start Quiz" Button**

   - Big orange button with arrow

4. **Expected Behavior**:
   ✅ Should navigate to dosha-quiz screen
   ✅ Should show Question 1
   ✅ Should be ready to answer questions

### **Test 3: Complete Flow**

1. **Take the Quiz**

   - Answer all 45 questions
   - Click "Finish" on last question

2. **View Results**

   - Should show completion screen with dosha results
   - Click "View Detailed Profile"

3. **Open Profile**

   - Should show personalized dosha profile

4. **Retake Quiz**

   - Click refresh icon (↻)
   - Should reset to Question 1

5. **Answer Differently**
   - Try different answers
   - Verify new results are saved

### **Test 4: Verify State Clearing**

1. **Open Metro Bundler Console**

   - Watch for console logs

2. **Click Retake**

   - Should see:
     ```
     Retake button pressed - setting flags
     useFocusEffect triggered - params.retake: true
     URL param detected - RESETTING QUIZ
     Quiz reset complete
     ```

3. **Verify Storage Cleared**
   - Check that these are removed:
     - `@ayurspace_retake_quiz`
     - `@ayurspace_dosha_profile`
     - `@ayurspace_quiz_answers`

## Troubleshooting

### Issue: Still shows completion screen

**Check Console for**:

- Is `useFocusEffect` being triggered?
- Is `params.retake` being detected?
- Are there any errors in the reset flow?

**Solution**:

```bash
# Full app reload
npx expo start --clear
```

### Issue: Navigation doesn't happen

**Check**:

1. Metro bundler is running
2. No TypeScript errors
3. Routes are registered in `app/_layout.tsx`:
   ```tsx
   <Stack.Screen name="dosha-quiz" options={{ headerShown: false }} />
   <Stack.Screen name="dosha-profile" options={{ headerShown: false }} />
   ```

**Solution**:

- Restart Expo dev server
- Reload app on device/simulator

### Issue: Answers persist after retake

**Verify**:

- AsyncStorage is being cleared in `useFocusEffect`
- State variables are reset: `setAnswers({})`
- Check console logs show "Quiz reset complete"

### Issue: Loading screen stuck

**Check**:

- `isResetting` state is set back to `false` after 100ms
- No errors in console

## Key Changes Summary

### Before (Not Working)

```tsx
// Used push (adds to navigation stack)
router.push({
  pathname: "/dosha-quiz",
  params: { retake: "true" },
});

// Limited state reset
setIsComplete(false);
setProfile(null);
```

### After (Working)

```tsx
// Uses replace (replaces current screen)
router.replace({
  pathname: "/dosha-quiz",
  params: { retake: "true", ts: Date.now().toString() },
});

// Complete state reset
setIsComplete(false);
setProfile(null);
setCurrentQuestionIndex(0);
setAnswers({});
slideAnim.setValue(0);
progressAnim.setValue(0);

// Clear ALL stored data
await AsyncStorage.removeItem("@ayurspace_retake_quiz");
await AsyncStorage.removeItem("@ayurspace_dosha_profile");
await AsyncStorage.removeItem("@ayurspace_quiz_answers");
```

## Debug Console Commands

```bash
# View AsyncStorage (React Native Debugger)
AsyncStorage.getAllKeys().then(keys => console.log(keys));

# Clear all AsyncStorage
AsyncStorage.clear();

# Reload app
r

# Clear cache and reload
shift+r
```

## Success Criteria

✅ Clicking retake button navigates to quiz
✅ Quiz resets to Question 1
✅ All previous answers are cleared
✅ Progress bar shows 0%
✅ Can complete quiz again
✅ New results are saved correctly
✅ Profile updates with new results

## Notes

- **router.replace()** is key - it forces screen remount
- **useFocusEffect** runs every time screen comes into focus
- **Dual detection** (URL params + AsyncStorage) ensures reset works
- **isResetting guard** prevents completion screen flash
- **Comprehensive logging** helps debug issues
