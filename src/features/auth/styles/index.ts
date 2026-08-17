import { StyleSheet } from 'react-native';

import { colors } from '@theme/Color';

type CreateStylesProps = {
width: number;
height: number;
};

export const createLoginStyles = ({
width,
height,
}: CreateStylesProps) => {
const isSmallDevice = width < 360;
const isLargeDevice = width >= 430;

const horizontalPadding = isSmallDevice
  ? 18
  : isLargeDevice
    ? 32
    : 24;

const cardPadding = isSmallDevice ? 16 : 20;

return StyleSheet.create({
safeArea: {
flex: 1,
backgroundColor: colors.background,
},

container: {
flexGrow: 1,
paddingHorizontal: horizontalPadding,
paddingTop: isSmallDevice ? 24 : 32,
paddingBottom: 24,
},

header: {
alignItems: 'center',
marginBottom: isSmallDevice ? 24 : 30,
},

logoContainer: {
width: isSmallDevice ? 54 : 64,
height: isSmallDevice ? 54 : 64,
borderRadius: 12,
backgroundColor: colors.primary,

alignItems: 'center',
justifyContent: 'center',

marginBottom: 18,
},

title: {
fontSize: isSmallDevice ? 23 : 27,
fontWeight: '700',
color: colors.text,
textAlign: 'center',
},

subtitle: {
marginTop: 6,
maxWidth: 280,

fontSize: isSmallDevice ? 11 : 12,
lineHeight: 18,

color: colors.textSecondary,
textAlign: 'center',
},

card: {
width: '100%',

maxWidth: 420,
alignSelf: 'center',

backgroundColor: colors.surface,

borderRadius: 12,
borderWidth: 1,
borderColor: colors.border,

padding: cardPadding,

shadowColor: colors.black,
shadowOffset: {
width: 0,
height: 2,
},
shadowOpacity: 0.05,
shadowRadius: 8,

elevation: 2,
},

fieldGroup: {
marginBottom: 18,
},

labelRow: {
flexDirection: 'row',
alignItems: 'center',

marginBottom: 7,
},

label: {
marginLeft: 7,

fontSize: isSmallDevice ? 11 : 12,
fontWeight: '600',

color: '#765F63',
},

inputContainer: {
minHeight: isSmallDevice ? 46 : 50,

flexDirection: 'row',
alignItems: 'center',

borderWidth: 1,
borderColor: colors.inputBorder,
borderRadius: 8,

backgroundColor: colors.white,

paddingHorizontal: 13,
},

input: {
flex: 1,

fontSize: 13,
color: colors.text,

paddingVertical: 0,
},

forgotButton: {
marginLeft: 'auto',
},

forgotText: {
color: '#4776D0',
fontSize: 11,
fontWeight: '600',
},

loginButton: {
minHeight: isSmallDevice ? 46 : 50,

alignItems: 'center',
justifyContent: 'center',

borderRadius: 7,

backgroundColor: colors.primary,

shadowColor: colors.primary,
shadowOffset: {
width: 0,
height: 3,
},
shadowOpacity: 0.18,
shadowRadius: 5,

elevation: 3,
},

loginButtonText: {
color: colors.white,
fontSize: 14,
fontWeight: '600',
},

divider: {
flexDirection: 'row',
alignItems: 'center',

marginVertical: 20,
},

dividerLine: {
flex: 1,
height: 1,
backgroundColor: '#E8DADC',
},

dividerText: {
marginHorizontal: 12,

color: '#806E72',
fontSize: 10,
fontWeight: '600',
},

biometricButton: {
minHeight: 46,

flexDirection: 'row',
alignItems: 'center',
justifyContent: 'center',

borderWidth: 1.5,
borderColor: '#8FAEE8',

borderRadius: 7,

backgroundColor: colors.white,
},

biometricText: {
marginLeft: 8,

color: '#668BD3',
fontSize: 12,
fontWeight: '500',
},

registerContainer: {
flexDirection: 'row',
flexWrap: 'wrap',

justifyContent: 'center',

marginTop: 22,
},

registerDescription: {
fontSize: 11,
color: '#84777A',
},

registerText: {
fontSize: 11,
fontWeight: '700',
color: colors.primary,
},

securitySection: {
flexDirection: 'row',
justifyContent: 'space-around',

width: '100%',
maxWidth: 420,

alignSelf: 'center',

marginTop: height < 700 ? 24 : 38,
},

securityItem: {
flex: 1,
alignItems: 'center',
paddingHorizontal: 4,
},

securityIcon: {
marginBottom: 8,
},

securityText: {
fontSize: isSmallDevice ? 8 : 9,
color: '#737373',
textAlign: 'center',
},

governmentNotice: {
marginTop: 24,

maxWidth: 370,
alignSelf: 'center',

fontSize: 9,
lineHeight: 14,

color: '#8D6A72',
textAlign: 'center',
},

footer: {
marginTop: 'auto',
paddingTop: 32,

alignItems: 'center',
},

copyright: {
fontSize: 8,
lineHeight: 12,
textAlign: 'center',

color: '#A48A90',
},
});
};