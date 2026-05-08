import React, { useState } from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import Input from './Input';
import Button from './Button';
import { CreateTaskPayload } from '../types';
import {
    COLORS,
    SPACING,
    FONT_SIZE,
    FONT_WEIGHT,
    BORDER_RADIUS,
    SHADOW,
} from '../utils/theme';

interface AddTaskModalProps {
    visible: boolean;
    onClose: () => void;
    onSubmit: (payload: CreateTaskPayload) => void;
    isLoading?: boolean;
}

/**
 * Bottom-sheet style modal for creating a new task.
 * Validates that the title is not empty before submitting.
 */
const AddTaskModal: React.FC<AddTaskModalProps> = ({
    visible,
    onClose,
    onSubmit,
    isLoading = false,
}) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [titleError, setTitleError] = useState('');

    const handleSubmit = () => {
        if (!title.trim()) {
            setTitleError('Task title is required');
            return;
        }
        onSubmit({ title: title.trim(), description: description.trim() });
        handleClose();
    };

    const handleClose = () => {
        setTitle('');
        setDescription('');
        setTitleError('');
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={handleClose}
            accessibilityViewIsModal
        >
            <TouchableOpacity
                style={styles.overlay}
                activeOpacity={1}
                onPress={handleClose}
                accessibilityLabel="Close modal"
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.sheet}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>New Task</Text>
                        <TouchableOpacity
                            onPress={handleClose}
                            style={styles.closeButton}
                            accessibilityRole="button"
                            accessibilityLabel="Close"
                        >
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Input
                            label="Title *"
                            placeholder="What needs to be done?"
                            value={title}
                            onChangeText={(text) => {
                                setTitle(text);
                                if (titleError) setTitleError('');
                            }}
                            error={titleError}
                            returnKeyType="next"
                            maxLength={200}
                        />
                        <Input
                            label="Description (optional)"
                            placeholder="Add more details..."
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            numberOfLines={3}
                            style={styles.descriptionInput}
                            maxLength={1000}
                        />
                    </ScrollView>

                    <Button
                        title="Add Task"
                        onPress={handleSubmit}
                        loading={isLoading}
                        style={styles.submitButton}
                    />
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    keyboardView: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    sheet: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: BORDER_RADIUS.xl,
        borderTopRightRadius: BORDER_RADIUS.xl,
        padding: SPACING.lg,
        paddingBottom: SPACING.xl,
        ...SHADOW.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xl,
        fontWeight: FONT_WEIGHT.bold,
        color: COLORS.textPrimary,
    },
    closeButton: {
        width: 32,
        height: 32,
        borderRadius: BORDER_RADIUS.full,
        backgroundColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        fontWeight: FONT_WEIGHT.bold,
    },
    descriptionInput: {
        height: 80,
        textAlignVertical: 'top',
        paddingTop: SPACING.sm,
    },
    submitButton: {
        marginTop: SPACING.md,
    },
});

export default AddTaskModal;
