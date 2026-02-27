import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";
import { getVisitors, updateVisitors } from "../lib/supabase_crud";

const DatabaseCallComponent = () => {
  const [data, setData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<null | Error>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getVisitors();
        setData(data);
      } catch (error) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {loading && <Text>Loading...</Text>}
      {error && <Text>{error.message}</Text>}
      {data &&
        data.map((visitor, index) => (
          <View key={index} style={styles.userCard}>
            <Pressable>
              <Text style={styles.userText}>Name: {visitor.visitor_name}</Text>
              <Text style={styles.userText}>Interest: {visitor.interest}</Text>
            </Pressable>
          </View>
        ))}
    </ScrollView>
  );
};

export default DatabaseCallComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  userCard: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  userText: {
    fontSize: 16,
    marginBottom: 5,
  },
});
