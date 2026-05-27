import { SafeAreaView } from '@/assets/constants/safeArea'
import { Link, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Text } from 'react-native'

const SubscriptionDetails = () => {
	const { id } = useLocalSearchParams<{ id: string }>()
	return (
		<SafeAreaView>
			<Text>Subscription Details: {id}</Text>
			<Link href={'/(tabs)'}>Home</Link>
		</SafeAreaView>
	)
}

export default SubscriptionDetails
