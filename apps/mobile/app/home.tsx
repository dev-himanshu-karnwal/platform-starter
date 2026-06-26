import { useLayoutEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from 'expo-router';
import { Button } from '@platform/ui-mobile';
import { useUsers } from '@platform/hooks';
import { colors } from '@platform/theme';
import { useApiClient } from '@/shared/providers/providers';
import { useAuth } from '@/shared/providers/auth-provider';

export default function HomeScreen() {
  const navigation = useNavigation();
  const { user, logout } = useAuth();
  const client = useApiClient();
  const { data: users, isLoading, error, refetch, isRefetching } = useUsers(client, {
    page: 1,
    limit: 10,
  });

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button title="Logout" variant="ghost" onPress={() => void logout()} />
      ),
    });
  }, [navigation, logout]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome, {user?.name ?? 'there'}</Text>
        <Text style={styles.subtitle}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Users</Text>
          <Button
            title={isRefetching ? 'Refreshing...' : 'Refresh'}
            variant="outline"
            disabled={isRefetching}
            onPress={() => void refetch()}
          />
        </View>

        {isLoading ? (
          <ActivityIndicator color={colors.primary[600]} style={styles.loader} />
        ) : null}

        {error ? (
          <Text style={styles.error}>
            Failed to load users. You may need admin permissions.
          </Text>
        ) : null}

        {users ? (
          <FlatList
            data={users}
            keyExtractor={(item) => item.id}
            refreshing={isRefetching}
            onRefresh={() => void refetch()}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View style={styles.rowContent}>
                  <Text style={styles.rowTitle}>{item.name}</Text>
                  <Text style={styles.rowSubtitle}>{item.email}</Text>
                </View>
                <Text style={styles.role}>{item.role}</Text>
              </View>
            )}
            ListEmptyComponent={<Text style={styles.empty}>No users found.</Text>}
            contentContainerStyle={users.length === 0 ? styles.emptyList : undefined}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    gap: 4,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.neutral[900],
  },
  subtitle: {
    fontSize: 14,
    color: colors.neutral[600],
  },
  section: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.neutral[900],
  },
  loader: {
    marginTop: 24,
  },
  error: {
    color: '#dc2626',
    fontSize: 14,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: colors.neutral[200],
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
  },
  rowContent: {
    flex: 1,
    marginRight: 12,
    gap: 2,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.neutral[900],
  },
  rowSubtitle: {
    fontSize: 13,
    color: colors.neutral[600],
  },
  role: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary[700],
    textTransform: 'uppercase',
  },
  empty: {
    textAlign: 'center',
    color: colors.neutral[500],
    marginTop: 24,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
