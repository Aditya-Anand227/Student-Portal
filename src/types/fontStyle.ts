import { TextStyle } from 'react-native';

type FontWeightType = TextStyle['fontWeight'];

export interface FontStyleObject {
    fontSize: number;
    fontWeight: FontWeightType;
}

export interface FontStyle {
    // Component-specific styles
    Display_Title: FontStyleObject;
    Large_Title: FontStyleObject;
    Major_Title: FontStyleObject;
    Major_Title_btn: FontStyleObject;
    Major_Medium: FontStyleObject;
    Major_Regular: FontStyleObject;
    Minor_Title: FontStyleObject;
    Minor_Regular: FontStyleObject;
    Minor_Medium_title: FontStyleObject;
    Body_Title: FontStyleObject;
    Body_Regular: FontStyleObject;
    Body_Medium: FontStyleObject;
    Subtext_title: FontStyleObject;
    Subtext_Regular: FontStyleObject;
    Subtext_Medium: FontStyleObject;
    Medium_Medium: FontStyleObject;
    Medium_Medium_btn: FontStyleObject;
    Stat_Title: FontStyleObject;
    Small_Weight: { fontWeight: FontWeightType };
    Medium_Text: FontStyleObject;

    // Direct font sizes
    Minor: number;
    Strong: number;
    Large: number;
    Major: number;
    Small: number;
    Standard: number;
    Extra_Large: number;
    Extra_Major: number;

    // Font weights
    weight100: FontWeightType;
    weight200: FontWeightType;
    weight300: FontWeightType;
    weight400: FontWeightType;
    weight500: FontWeightType;
    weight600: FontWeightType;
    weight700: FontWeightType;
}