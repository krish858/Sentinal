import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import * as Clipboard from 'expo-clipboard';
import { RandomManogramCss } from '@/utils/RandomManogramCss';

type Props = {
  issuer: string;
  label: string;
  code: string;
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function CodeCard({
  issuer,
  label,
  code,
}: Props) {
  const [seconds, setSeconds] = useState(30 - (Math.floor(Date.now() / 1000) % 30));
  const [window, setWindow] = useState(Math.floor(Date.now() / 30000));
  const [copied, setCopied] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(30 - (Math.floor(Date.now() / 1000) % 30));
      setWindow(Math.floor(Date.now() / 30000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const left = 30 - ((Date.now() % 30000) / 1000);
    progress.setValue((30 - left) / 30);
    const anim = Animated.timing(progress, {
      toValue: 1,
      duration: left * 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [window]);

  const copy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const warning = seconds <= 6;

  return (
    <Pressable
      onPress={copy}
      className={`flex-row items-center gap-3.5 rounded-[18px] border px-4 py-4 ${
        copied ? 'bg-[#1A2422] border-[#4ED8C0]/50' : 'bg-[#15181B] border-white/6'
      }`}
    >
      <View className={`h-10.5 w-10.5 items-center justify-center rounded-[13px] ${RandomManogramCss(issuer)}`}>
        <Text className="font-bold text-base text-current">{issuer.charAt(0)}</Text>
      </View>

      <View className="flex-1">
        <Text numberOfLines={1} className={`text-[12.5px] font-semibold ${copied ? 'text-[#4ED8C0]' : 'text-white/50'}`}>
          {copied ? 'Copied to clipboard' : issuer}
        </Text>
        <Text className="my-px text-[25px] leading-7.5 tracking-[1.2px] tabular-nums text-[#F4F6F5]">
          {code.slice(0, 3)} {code.slice(3)}
        </Text>
        <Text numberOfLines={1} className="text-[11.5px] text-white/30">
          {label}
        </Text>
      </View>

      <Svg width={38} height={38} viewBox="0 0 40 40" className="-rotate-90">
        <Circle cx={20} cy={20} r={16} stroke="rgba(255,255,255,0.09)" strokeWidth={3} fill="none" />
        <AnimatedCircle
          cx={20}
          cy={20}
          r={16}
          stroke={warning ? '#F0A94B' : '#4ED8C0'}
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={100.5}
          strokeDashoffset={progress.interpolate({ inputRange: [0, 1], outputRange: [0, 100.5] })}
        />
      </Svg>
    </Pressable>
  );
}