import { tabs } from '@/assets/constants/data'
import { colors, components } from '@/assets/constants/theme'
import clsx from 'clsx'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const tabBar = components.tabBar

const TabsLayout = () => {
	const insets = useSafeAreaInsets()

	const TabIcon = ({ focused, icon }: TabIconProps) => (
		<View className='tabs-icon'>
			<View className={clsx('tabs-pill', focused && 'tabs-active')}>
				<Image source={icon} className='tabs-glyph' />
			</View>
		</View>
	)
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarShowLabel: false,
				tabBarStyle: {
					position: 'absolute',
					bottom: Math.max(tabBar.horizontalInset, insets.bottom),
					marginHorizontal: tabBar.horizontalInset,
					borderRadius: tabBar.radius,
					height: tabBar.height,
					backgroundColor: colors.primary,
					paddingBottom: 0,
				},

				tabBarItemStyle: {
					flexDirection: 'row',
					alignItems: 'center',
				},
			}}
		>
			{tabs.map(tab => (
				<Tabs.Screen
					key={tab.name}
					name={tab.name}
					options={{
						title: tab.title,
						tabBarIcon: ({ focused }) => (
							<TabIcon focused={focused} icon={tab.icon} />
						),
					}}
				/>
			))}
			<Tabs.Screen name='subscriptions/[id]' options={{ href: null }} />
		</Tabs>
	)
}

export default TabsLayout
