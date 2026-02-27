import { StatusBar } from "expo-status-bar";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
} from "react-native";
import NameDancer from "../components/name_dancer";
import { useState, useEffect } from "react";
import {
  getVisitors,
  addVisitors,
  updateVisitors,
  updateVisitor2,
  deleteVisitors,
} from "../lib/supabase_crud";
import { set } from "date-fns";

export default function App() {
  const initialNames = ["Alice", "Bob", "Charlie", "David", "Eve"];
  const [data, setData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<null | Error>(null);
  const [displayedNames, setDisplayedNames] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [inputPreference, setInputPreference] = useState<string>("");

  const saitImage = require("../assets/sait.jpeg");

  // Function to shuffle an array
  const shuffleArray = (array: string[]): string[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Effect for shuffling names every 3 seconds
  useEffect(() => {
    const shuffleTimer = setInterval(() => {
      setDisplayedNames((prevNames) => shuffleArray([...prevNames]));
    }, 3000);

    // Clean up the interval when component unmounts
    return () => clearInterval(shuffleTimer);
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (data) {
      createPreferenceStrings(data);
    }
  }, [data]);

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

  const addName = async () => {
    if (inputValue && inputPreference) {
      await addVisitors({
        visitor_name: inputValue,
        interest: inputPreference,
      });
      setInputValue("");
      setInputPreference("");
      fetchData();
    }
  };

  const update_visitor_data = async () => {
    const visitor = {
      visitor_name: "sola",
      interest: "React Native",
    };

    try {
      await updateVisitors(visitor);
    } catch (error) {
      setError(error as Error);
    }
  };

  const update_visitor_data2 = async (visitor_id: number) => {
    const visitor = {
      visitor_name: "john",
      interest: "Surfing",
    };

    try {
      await updateVisitor2(visitor_id, visitor);
    } catch (error) {
      setError(error as Error);
    } finally {
      fetchData();
    }
  };

  const deleteVisitorsfunction = async (visitor_name: string) => {
    console.log("deleteVisitors");
    try {
      await deleteVisitors(visitor_name);
    } catch (error) {
      setError(error as Error);
    } finally {
      fetchData();
    }
  };

  function createPreferenceStrings(people: any[]) {
    // Create a new array of strings by mapping over the people array
    const preferenceStrings = people.map((person) => {
      // For each person, create a string in the format "name likes interests"
      return `${person.visitor_name} likes ${person.interest}`;
    });

    setDisplayedNames(preferenceStrings);
  }

  return (
    <View style={styles.container}>
      <View
        style={{
          height: "40%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image source={saitImage} style={styles.image} />
        <Text style={styles.text}>
          Hello there! Welcome to SAIT Open House!
        </Text>
        <Text style={styles.text}>Enter your name below.</Text>
      </View>

      <NameDancer names={displayedNames} animationType="wave" />
      <View
        style={{
          height: "25%",
          justifyContent: "flex-start",
        }}
      >
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={setInputValue}
          placeholder="Enter your name"
          onSubmitEditing={addName}
        />
        <TextInput
          style={styles.input}
          value={inputPreference}
          onChangeText={setInputPreference}
          placeholder="What do you like?"
        />
        <Pressable onPress={addName} style={{ alignItems: "center" }}>
          <Text style={styles.button}>Add Name</Text>
        </Pressable>
        {/* <Pressable
          onPress={() => deleteVisitorsfunction("aanu")}
          style={{ alignItems: "center" }}
        >
          <Text style={styles.button}>Delete</Text>
        </Pressable> */}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    color: "#f0f0f0",
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    width: 200,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    margin: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    width: 200,
    textAlign: "center",
  },
  image: {
    width: 220,
    height: 240,
    borderRadius: 18,
  },
  text: {
    color: "black",
    fontSize: 20,
  },
});
